/**
 * Entrada única do domínio — contrato v1.0.0.
 *
 * O orquestrador do Nexus não lê mais nada deste repositório além deste
 * arquivo. Tudo que o domínio publica (rotas, eventos, dependências) passa
 * por aqui — é o que impede a unificação de virar dependência invisível.
 *
 * Especificação: docs/NEXUS-CONTRATO.md no Projeto-Baluarte.
 */

export default {
  nome: 'content',
  versao: '0.1.0',
  contrato: '1.1.0',
  natureza: 'paginas',

  /* Vazio de propósito: nada foi extraído ainda. Declarar rota cujo load
   * aponta pra arquivo inexistente seria o orquestrador prometendo tela
   * que quebra ao abrir. Cada entrada chega junto com a página dela. */
  rotas: [],

  /* O que VAI ser publicado. Existe pra que o mapa do Nexus e este
   * repositório não contem histórias diferentes enquanto o domínio
   * está vazio. */
  planejado: [
    { path: '/biblioteca', titulo: 'Biblioteca', peso: 'leve', origem: 'src/pages/biblioteca.js' },
    { path: '/universo', titulo: 'Universo', peso: 'leve', origem: 'src/pages/universo.js' },
    { path: '/filmes', titulo: 'Filmes', peso: 'leve', origem: 'src/pages/filmes.js' },
    { path: '/memes', titulo: 'Memes', peso: 'leve', origem: 'src/pages/memes.js' },
    { path: '/jogos', titulo: 'Jogos', peso: 'leve', origem: 'src/pages/jogos.js' },
    { path: '/batalha-naval', titulo: 'Batalha Naval', peso: 'leve', origem: 'src/pages/batalha-naval.js' },
    { path: '/zomboid', titulo: 'Project Zomboid', peso: 'leve', origem: 'src/pages/zomboid.js' },
    { path: '/zomboid-admin', titulo: 'Zomboid — admin', peso: 'leve', origem: 'src/pages/zomboid-admin.js' },
  ],

  /* O que este domínio expõe na home (contrato §1.2, decisão D-003). São
   * quatro entradas porque a home hoje mostra três contadores e duas
   * prateleiras vindas daqui — cada uma vira uma declaração explícita. */
  destaques: [
    {
      rotulo: 'Arcos',
      rota: '/biblioteca',
      total: 24,
      fonte: 'src/data/cronicas.js — export ARCS_TOTAL (== ARCS.length, medido em 2026-08-02)',
    },
    {
      rotulo: 'Capítulos',
      rota: '/biblioteca',
      total: 33,
      fonte: 'src/data/cronicas.js — export CHAPTERS_TOTAL (soma dos chapters dos arcos, medido em 2026-08-02)',
    },
    {
      rotulo: 'Universos',
      rota: '/universo',
      total: 21,
      fonte: 'src/data/universos.js — export TOTAL_UNIVERSOS (== UNIVERSOS.length, medido em 2026-08-02)',
      itens: () => import('./src/destaques-universos.js'),
    },
    {
      rotulo: 'Crônicas',
      rota: '/biblioteca',
      itens: () => import('./src/destaques-cronicas.js'),
    },
  ],

  /* Declarar é obrigatório: evento não declarado é acoplamento escondido. */
  eventos: {
    emite: [],
    escuta: [],
  },

  precisa: ['baluarte-core', 'baluarte-shell', 'baluarte-data'],

  /** Sobe quando o módulo entra. `ctx` traz router, bus, appState, storage. */
  async iniciar(_ctx) {},

  /** Desmonta: solte listener, timer e worker. O que sobra vaza entre rotas. */
  async parar() {},
};
