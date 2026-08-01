/**
 * Entrada única do domínio geo/tático — contrato v1.0.0.
 *
 * O orquestrador do Nexus não lê mais nada deste repositório além deste
 * arquivo. Tudo que o domínio publica (rotas, eventos, dependências) passa
 * por aqui — é o que impede a unificação de virar dependência invisível.
 *
 * Especificação: docs/NEXUS-CONTRATO.md no Projeto-Baluarte.
 * Origem deste domínio: decisão D-001 (docs/NEXUS-DECISOES.md).
 */

export default {
  nome: 'geo',
  versao: '0.1.0',
  contrato: '1.0.0',
  natureza: 'paginas',

  /* Vazio de propósito: nada foi extraído ainda. Declarar rota que não existe
   * seria o orquestrador prometendo tela que quebra ao abrir. Cada entrada
   * aqui chega junto com a página dela. */
  rotas: [],

  /* O que VAI ser publicado, na ordem de extração. Existe pra que o mapa do
   * Nexus e este repositório não contem histórias diferentes enquanto o
   * domínio está vazio. */
  planejado: [
    { path: '/mapa', titulo: 'Mapa tático', peso: 'leve', origem: 'src/pages/mapa.js' },
    { path: '/vanguard', titulo: 'Computador de tiro', peso: 'leve', origem: 'src/pages/vanguard.js' },
    { path: '/triangulacao', titulo: 'Triangulação', peso: 'leve', origem: 'src/pages/triangulacao.js' },
    { path: '/geo', titulo: 'GeoPulse', peso: 'leve', origem: 'src/pages/geopulse.js' },
    { path: '/radar', titulo: 'Radar acústico', peso: 'leve', origem: 'src/pages/radar.js' },
    { path: '/find', titulo: 'Onde Estou?', peso: 'leve', origem: 'src/pages/find.js' },
  ],

  /* Declarar é obrigatório: evento não declarado é acoplamento escondido.
   * Entra junto com a página que emite/escuta. */
  eventos: {
    emite: [],
    escuta: [],
  },

  precisa: ['baluarte-core', 'baluarte-shell', 'baluarte-data'],

  /* Repositório de fora do Nexus consumido como biblioteca. O motor de
   * balística/grade tem UMA implementação — nunca uma cópia aqui. */
  externos: ['Project-Vanguard'],

  /** Sobe quando o módulo entra. `ctx` traz router, bus, appState, storage. */
  async iniciar(_ctx) {},

  /** Desmonta: solte listener, timer, worker e faixa de microfone. O radar e o
   * /find abrem captura de áudio — o que não for solto aqui vaza entre rotas. */
  async parar() {},
};
