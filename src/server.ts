import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { destinoDoEnderecoAntigo } from "./lib/enderecos-antigos";
import { renderErrorPage } from "./lib/error-page";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!isH3SwallowedErrorBody(body)) return response;

  console.error(consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function isH3SwallowedErrorBody(body: string): boolean {
  try {
    const payload = JSON.parse(body) as { unhandled?: unknown; message?: unknown };
    return payload.unhandled === true && payload.message === "HTTPError";
  } catch {
    return false;
  }
}

export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    // Endereços do site anterior: 301 para a página nova (vale quando o domínio vier para cá).
    if (request.method === "GET" || request.method === "HEAD") {
      const url = new URL(request.url);
      const destino = destinoDoEnderecoAntigo(url.pathname);
      // O WordPress terminava os endereços em "/" (/quem-somos/). O roteador responderia 307,
      // temporário; o 301 diz ao Google que o endereço sem a barra é o definitivo.
      // As barras do começo viram uma só: "//outro-site.com/" não pode virar um link externo.
      const semBarra =
        url.pathname.length > 1 && url.pathname.endsWith("/")
          ? "/" + url.pathname.replace(/^\/+|\/+$/g, "") + url.search
          : null;
      const location = destino ?? semBarra;
      if (location) {
        return new Response(null, {
          status: 301,
          // Endereço relativo (RFC 9110): não depende do host repassado pela Vercel.
          headers: { location },
        });
      }
    }
    try {
      const handler = await getServerEntry();
      const response = await handler.fetch(request, env, ctx);
      return await normalizeCatastrophicSsrResponse(response);
    } catch (error) {
      console.error(error);
      return new Response(renderErrorPage(), {
        status: 500,
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
  },
};
