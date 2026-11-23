import { useState } from "react";
import { Pause, Play } from "lucide-react";

import type { Apoiador } from "@/lib/apoiadores";
import { cn } from "@/lib/utils";

function Logo({ apoiador, decorativo }: { apoiador: Apoiador; decorativo?: boolean }) {
  return (
    <li className="flex h-24 w-44 shrink-0 items-center justify-center px-4">
      <img
        src={apoiador.arquivo}
        alt={decorativo ? "" : apoiador.nome}
        width={apoiador.largura}
        height={apoiador.altura}
        loading="lazy"
        decoding="async"
        className={cn(
          "max-h-16 w-auto max-w-full object-contain",
          apoiador.escurecer && "brightness-0 opacity-70",
        )}
      />
    </li>
  );
}

/**
 * Faixa de logos que rola devagar e sem parar, num só painel. Pausa com o mouse em cima e pelo
 * botão (WCAG 2.2.2). Com redução de movimento, os logos ficam parados, em grade.
 */
export function CarrosselDeLogos({
  apoiadores,
  rotulo,
}: {
  apoiadores: Apoiador[];
  rotulo: string;
}) {
  const [parado, setParado] = useState(false);

  return (
    <div className="relative overflow-hidden rounded-3xl border border-border bg-card shadow-soft">
      {/* Com movimento: a lista vai duplicada para a volta não ter emenda; a cópia fica oculta. */}
      <div className="group py-6 motion-reduce:hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
        <div
          className={cn(
            "flex w-max animate-[rolar-logos_60s_linear_infinite] group-hover:[animation-play-state:paused]",
            parado && "[animation-play-state:paused]",
          )}
        >
          <ul aria-label={rotulo} className="flex">
            {apoiadores.map((a) => (
              <Logo key={a.arquivo} apoiador={a} />
            ))}
          </ul>
          <ul aria-hidden="true" className="flex">
            {apoiadores.map((a) => (
              <Logo key={a.arquivo} apoiador={a} decorativo />
            ))}
          </ul>
        </div>
      </div>
      <button
        type="button"
        onClick={() => setParado((p) => !p)}
        aria-label={parado ? "Continuar a rolagem dos logos" : "Pausar a rolagem dos logos"}
        className="absolute bottom-2 right-2 inline-flex size-11 items-center justify-center rounded-full bg-white/95 text-brand-blue-deep shadow-soft transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-brand-blue motion-reduce:hidden"
      >
        {parado ? (
          <Play className="size-4" aria-hidden="true" />
        ) : (
          <Pause className="size-4" aria-hidden="true" />
        )}
      </button>

      {/* Sem movimento: os mesmos logos, parados, em grade. */}
      <ul
        aria-label={rotulo}
        className="hidden flex-wrap justify-center gap-y-2 px-4 py-6 motion-reduce:flex"
      >
        {apoiadores.map((a) => (
          <Logo key={a.arquivo} apoiador={a} />
        ))}
      </ul>
    </div>
  );
}
