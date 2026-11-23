/*
 * Mural de apoiadores do Amigos INAV: as marcas da seção "Parceiros" da página inicial do site
 * anterior (plugin Logos Showcase), os 16 logos publicados lá, na mesma ordem (mais recentes
 * primeiro). Decisão do usuário, 23/11/2026. Ficou fora só o crédito do desenvolvedor do site
 * anterior, que não era apoiador. Arquivos em public/img/amigos-inav/apoiadores, sem metadados.
 */
export type Apoiador = {
  nome: string;
  arquivo: string;
  largura: number;
  altura: number;
  /** Logo claro, feito para fundo escuro: no painel branco ele aparece em cinza-escuro. */
  escurecer?: boolean;
};

const PASTA = "/img/amigos-inav/apoiadores";

export const apoiadores: Apoiador[] = [
  { nome: "Instituto +Brasal", arquivo: "instituto-brasal.png", largura: 400, altura: 146 },
  { nome: "UniProjeção", arquivo: "uniprojecao.png", largura: 400, altura: 75, escurecer: true },
  { nome: "Brasal", arquivo: "brasal.png", largura: 200, altura: 80 },
  { nome: "Liga do Bem", arquivo: "liga-do-bem.png", largura: 150, altura: 150 },
  { nome: "Um Novo Olhar Brasília", arquivo: "um-novo-olhar.png", largura: 150, altura: 150 },
  {
    nome: "Centro Espírita da Fraternidade Cícero Pereira (CECIPE)",
    arquivo: "cecipe.png",
    largura: 259,
    altura: 80,
  },
  { nome: "Projeto +Amor", arquivo: "projeto-mais-amor.png", largura: 150, altura: 150 },
  { nome: "GPS Foundation", arquivo: "gps-foundation.png", largura: 150, altura: 150 },
  { nome: "Mesa Brasil Sesc", arquivo: "mesa-brasil-sesc.png", largura: 166, altura: 120 },
  { nome: "Instituto Sabin", arquivo: "sabin.png", largura: 225, altura: 87 },
  { nome: "Seconci DF", arquivo: "seconci-df.png", largura: 231, altura: 80 },
  {
    nome: "Secretaria de Estado de Educação do Distrito Federal",
    arquivo: "seedf.png",
    largura: 343,
    altura: 160,
  },
  { nome: "Receita Federal", arquivo: "receita-federal.png", largura: 176, altura: 150 },
  { nome: "Casa Azul", arquivo: "casa-azul.png", largura: 127, altura: 140 },
  { nome: "Universidade Católica de Brasília", arquivo: "ucb.png", largura: 400, altura: 81 },
  {
    nome: "Fundo dos Direitos da Criança e do Adolescente do DF (FDCA)",
    arquivo: "fdca.png",
    largura: 400,
    altura: 133,
  },
].map((a) => ({ ...a, arquivo: `${PASTA}/${a.arquivo}` }));
