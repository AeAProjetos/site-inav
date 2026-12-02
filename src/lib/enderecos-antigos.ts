/*
 * Endereços do site anterior (WordPress, inav.org.br). Quando o domínio vier para o site novo,
 * cada um redireciona (301) para a página nova equivalente, para não perder quem chega pelo
 * Google ou por um link antigo. O redirecionamento fica em src/server.ts.
 *
 * A lista das páginas, das notícias e das categorias saiu da API do WordPress antigo em
 * 02/12/2026: 26 páginas, 147 notícias (88 do arquivo do blog e 59 de documentos) e 15 categorias.
 */

/** Notícias do pacote do Blog (arquivo_2017_2023.json): vão para o arquivo do blog. */
const noticias = new Set([
  "/19-de-abril-dia-dos-povos-indigenas",
  "/1a-aula-projeto-drone-a-porta-para-o-futuro",
  "/2a-campanha-doacao-cestas-basicas-do-banco-de-alimentos",
  "/3a-formacao-continuada",
  "/a-importancia-das-hortas",
  "/acoes-em-educacao-nutricional",
  "/agradecimento",
  "/amor-violencia-nao-campanha-contra-o-abuso-e-violencia-infantil",
  "/aniversario-de-17-anos-do-inav",
  "/apresentacao-teatral",
  "/arraia-inav-2022",
  "/arraia-inav-2023",
  "/atendimento-da-equipe-do-posto-de-saude",
  "/atendimento-psicologico",
  "/atividades-em-comemoracao-ao-dia-da-independencia-do-brasil",
  "/atividades-tematicas-da-semana-do-cerrado",
  "/baile-a-fantasia",
  "/bolao-do-emagrecimento",
  "/campanha-de-arrecadacao-para-o-enfrentamento-ao-novo-coronavirus-3",
  "/campanha-de-doacao-de-cesta-basica",
  "/campanha-de-prevencao-contra-o-cancer-de-mama",
  "/campanha-de-vacinacao-contra-a-gripe-influenza",
  "/campanha-doacao-cestas-basicas-do-banco-de-alimentos",
  "/campanha-pascoa-solidaria-2",
  "/circular-funcionamento-creches",
  "/comemoracao-do-07-de-setembro",
  "/comunicado",
  "/contacao-de-historias-nutritivas",
  "/decisao-judicial",
  "/desfile-da-independencia-do-brasil",
  "/desfile-de-primavera",
  "/dia-letivo-tematico",
  "/dia-letivo-tematico-planejamento-com-a-comunidade-escolar",
  "/doacao",
  "/doacao-de-livros-da-escritora-maria-liz-da-cunha-oliveira",
  "/doacao-embaixada-de-israel",
  "/doacao-mesa-brasil-sesc",
  "/educacao-alimentar-e-nutricional-com-a-universidade-catolica-ucb",
  "/entrega-cartao-alimentacao",
  "/entrega-do-cartao-bolsa-alimentacao",
  "/feliz-pascoa",
  "/feliz-pascoa-2",
  "/festa-da-familia-4",
  "/festa-das-regioes-2",
  "/festa-de-natal",
  "/festival-gastronomico-mesa-brasil",
  "/homenagem-ao-dia-do-trabalhador",
  "/homenagem-de-algumas-criancas-ao-dia-dos-professores",
  "/inauguracao-do-espaco-recreativo-fabio-teixeira-alves-festa-de-natal",
  "/inav-tec",
  "/inav-tec-excel-basico",
  "/informativo",
  "/insercao-e-acolhimento-das-criancas",
  "/juntos-contra-a-covid-doe-amor-doe-mascaras",
  "/mes-de-conscientizacao-do-autismo",
  "/minha-familia-meu-tesouro",
  "/mocao-de-louvor",
  "/musical-da-patrulha-canina",
  "/musical-masha-e-o-urso",
  "/oficina-de-brigadeiro-para-vencedores-do-projeto-desperdicio-zero",
  "/oficina-de-difusor-e-palestras-com-as-familias",
  "/oficina-de-drone-projeto-drone-a-porta-para-o-futuro",
  "/parceria",
  "/passeio-ao-parque-ana-lidia",
  "/passeio-ao-parque-de-aguas-claras",
  "/passeio-ao-viveiro-da-novacap",
  "/pesagem-das-criancas-2o-semestre-de-2019",
  "/pesquisa-de-satisfacao-de-2018",
  "/piquenique-da-letra-b",
  "/piquenique-em-comemoracao-a-semana-do-brincar",
  "/plenarinha-regional",
  "/praticas-em-saude-coletiva",
  "/programa-saude-na-escola-pse",
  "/projeto-criancas-da-cozinha",
  "/projeto-frutos-de-solidariedade",
  "/projeto-horta-com-a-parceria-da-empresa-cafe-pilotis",
  "/projeto-oficina-gourmet",
  "/projeto-plenarinha-2",
  "/reuniao-de-pais-e-mestres",
  "/sanitizacao-do-inav",
  "/semana-da-crianca",
  "/semana-da-crianca-2",
  "/semana-da-crianca-3",
  "/semana-distrital-de-conscientizacao-do-uso-sustentavel-da-agua",
  "/tour-por-brasilia-com-os-maternais",
  "/tratamento-capilar",
  "/viva-a-primavera",
  "/xi-plenarinha-regional",
]);

/**
 * Notícias que só publicavam um documento (termos, prestações de contas, certidões, balanços,
 * pesquisas): vão para a biblioteca da Transparência.
 */
const documentos = new Set([
  "/1o-termo-aditivo-ao-termo-de-colaboracao-no-089-2023",
  "/1o-termo-aditivo-ao-termo-de-colaboracao-no-133-2017",
  "/2o-termo-aditivo-ao-termo-de-colaboracao-89-2023",
  "/2o-termo-aditivo-ao-termo-de-colaboracao-no-133-2017",
  "/3097",
  "/3o-termo-aditivo-ao-termo-de-colaboracao-89-2023",
  "/3o-termo-aditivo-ao-termo-de-colaboracao-89-2023-2",
  "/3o-termo-aditivo-ao-termo-de-colaboracao-no-133-2017",
  "/4o-termo-aditivo-ao-termo-de-colaboracao-no-133-2017",
  "/5o-termo-aditivo-ao-termo-de-colaboracao-no-133-2017",
  "/apostilamento-no-01",
  "/aprovacao-prestacao-de-contas-sedf-2009",
  "/aprovacao-prestacao-de-contas-sedf-2010",
  "/aprovacao-prestacao-de-contas-sedf-2011-2013",
  "/aprovacao-prestacao-de-contas-sedf-2012",
  "/aprovacao-prestacao-de-contas-sedf-2014",
  "/aprovacao-prestacao-de-contas-sedf-2015-2016",
  "/aprovacao-prestacao-de-contas-sedf-2016",
  "/aprovacao-prestacao-de-contas-sedf-2018",
  "/aprovacao-prestacao-de-contas-sedf-termo-133-2017",
  "/aprovacao-prestacao-de-contas-sedf-termo-23-2017",
  "/avaliacao-messa-brasil-sesc",
  "/balanco-patrimonial",
  "/calendario-escolar-2018",
  "/cert-de-ent-beneficentes-de-assistencia-social-cebas",
  "/certificado-de-utilidade-publica-estadual",
  "/certificado-phomenta",
  "/certificado-selo-social",
  "/codigo-de-conduta-etica",
  "/conselho-de-assistencia-social-do-df-cas",
  "/conselho-dos-direitos-da-crianca-e-do-adolescente-cdca",
  "/credenciamento-sedf",
  "/demonstracao-das-mutacoes-do-patrimonio",
  "/demonstracao-de-superavit-ou-deficit",
  "/demonstracao-do-fluxo-de-caixa",
  "/detalhamento-dos-valores-recebidos-referentes-ao-tc-089-2023",
  "/detalhamento-dos-valores-recebidos-referentes-ao-tc-133-2017-2",
  "/estatuto-inav",
  "/fornecedores-de-bens-e-prestadores-de-servicos",
  "/organograma",
  "/pesquisa-de-satisfacao-2018",
  "/pesquisa-de-satisfacao-2022",
  "/pesquisa-de-satisfacao-realizada-pela-sedf-2017",
  "/pesquisa-de-satisfacao-realizada-pela-sedf-2018",
  "/pesquisa-de-satisfacao-realizada-pela-sedf-2019",
  "/plano-de-acao-de-retorno-as-atividades-presenciais",
  "/projeto-politico-pedagogico",
  "/relatorio-de-atividade-2018",
  "/relatorio-dos-auditores-independentes-sobre-as-demonstracoes-contabeis",
  "/relatorio-sabin-crianca-e-saude",
  "/situacao-de-prestacao-de-contas-referente-ao-termo-de-colaboracao-no-133-17",
  "/situacao-de-prestacao-de-contas-referente-ao-termo-de-colaboracao-no-89-2023",
  "/situacao-de-prestacao-de-contas-referente-ao-termo-de-colaboracao-no-89-2023-2",
  "/termo-de-colaboracao-no-089-2023",
  "/termo-de-colaboracao-no-133-2017",
  "/termo-de-colaboracao-no-39-2018",
  "/termo-de-fomento-no-13-2019",
  "/transparencia-recursos-humanos",
]);

/**
 * Páginas do site antigo que não existem no novo, cada uma com a página equivalente.
 * As que têm o mesmo endereço no site novo (Quem Somos, Educação Infantil, Transparência,
 * Bazar, Blog, Contato e Política de Privacidade) não entram aqui. /quer-ajudar tem rota própria.
 */
const paginas = new Map([
  ["/contribuicoes", "/amigos-inav"],
  ["/empresa-parceira", "/amigos-inav"],
  // O site novo não oferece voluntariado (regra do INAV): quem procurava ajudar vai ao Amigos INAV.
  ["/voluntario", "/amigos-inav"],
  ["/etica", "/contato#etica"],
  ["/organograma-inav", "/transparencia#governanca"],
  ["/cardapio", "/blog#cardapio"],
  ["/cardapio-junho-2018-11-06-2018-18-06-2018", "/blog#cardapio"],
  ["/calendario", "/educacao-infantil"],
  ["/agenda", "/blog"],
  ["/videos", "/blog"],
  ["/faq", "/contato"],
  ["/trabalhe-conosco", "/contato"],
  ["/entrando-na-roda", "/projetos"],
  ["/link-sonhos-e-vidas", "/projetos"],
  ["/termos-e-condicoes", "/politica-de-privacidade"],
  ["/manutencao", "/"],
  ["/confirmacao", "/"],
  ["/4650-2", "/"],
]);

/** Categorias do blog antigo (/category/<nome>). As que não estão aqui vão para /blog. */
const categorias = new Map([
  ["certificacoes", "/transparencia#certidoes"],
  ["documentos-contabeis", "/transparencia#documentos"],
  ["fornecedores-prestadores", "/transparencia#documentos"],
  ["informacoes-institucionais", "/transparencia#documentos"],
  ["organograma", "/transparencia#governanca"],
  ["parceria-cdca-df", "/transparencia#documentos"],
  ["parceria-mesabrasil-sesc", "/transparencia#documentos"],
  ["prestacao-de-contas", "/transparencia#documentos"],
  ["termo", "/transparencia#parcerias"],
  ["colaboracao", "/transparencia#parcerias"],
  ["cardapio", "/blog#cardapio"],
  ["calendario", "/educacao-infantil"],
]);

/** Destino do redirecionamento, ou null se o endereço não é do site antigo. */
export function destinoDoEnderecoAntigo(pathname: string): string | null {
  let caminho: string;
  try {
    caminho = decodeURIComponent(pathname);
  } catch {
    return null;
  }
  caminho = caminho.replace(/\/+$/, "").toLowerCase();

  if (noticias.has(caminho)) return "/blog#arquivo";
  if (documentos.has(caminho)) return "/transparencia#documentos";
  const pagina = paginas.get(caminho);
  if (pagina) return pagina;

  const categoria = /^\/category\/([^/]+)/.exec(caminho)?.[1];
  if (categoria) return categorias.get(categoria) ?? "/blog";
  // Listas do WordPress: etiquetas, autores, páginas da lista de posts e o feed.
  if (/^\/(tag|author)\//.test(caminho) || /^\/page\/\d+$/.test(caminho)) return "/blog";
  if (caminho === "/feed" || caminho === "/comments/feed") return "/blog";
  // PDFs que o site antigo hospedava (links do Google e de outros sites).
  if (caminho.startsWith("/wp-content/uploads/") && caminho.endsWith(".pdf")) {
    return "/transparencia#documentos";
  }
  return null;
}
