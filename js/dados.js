// =============================================================
// CONTEÚDO DO SITE — edite aqui sem mexer no resto do código.
// =============================================================

export const projeto = {
  titulo: "Vacinas Salvam Vidas",
  subtitulo: "Projeto de extensão sobre o negacionismo vacinal e os mitos que circulam na internet",
  curso: "Licenciatura em Ciências Biológicas",
  instituicao: "IFMA — Campus São Luís Monte Castelo, São Luís – MA",
  // Logo do IFMA: coloque o arquivo oficial em img/logo-ifma.png.
  // Enquanto o arquivo não existir, o espaço da logo fica escondido.
  logo: "img/logo-ifma.png",
  // Integrantes do grupo (discentes). Acrescente os nomes que faltam.
  equipe: [
    "Marival Silva Diniz",
  ],
  siteUrl: "https://vacinas-salvam-vidas-ifma.netlify.app",
};

// Links oficiais usados nos cards
const L = {
  danos2026: "https://www.gov.br/saude/pt-br/assuntos/saude-com-ciencia/noticias/2026/abril/e-falso-que-vacina-contra-a-covid-19-foi-projetada-para-causar-danos-a-saude",
  duvidasCovid: "https://www.gov.br/saude/pt-br/assuntos/saude-com-ciencia/noticias/2024/novembro/confira-as-respostas-as-principais-duvidas-sobre-as-vacinas-contra-a-covid-19",
  aids: "https://www.gov.br/saude/pt-br/assuntos/saude-com-ciencia/noticias/2024/novembro/vacina-contra-covid-19-nao-causa-aids",
  faq: "https://www.gov.br/saude/pt-br/vacinacao/faq",
  oitoMitos: "https://bvsms.saude.gov.br/oito-mitos-e-verdades-sobre-a-vacinacao-e-sua-importancia-para-a-saude-de-todos/",
  esavi: "https://www.gov.br/saude/pt-br/vacinacao/esavi",
};

// Cada mito: o que se diz por aí x o que a ciência e o Ministério da Saúde dizem
export const mitos = [
  {
    id: "jacare",
    icone: "jacare",
    mito: "Quem toma vacina vira jacaré.",
    verdade:
      "A vacina não muda o corpo de ninguém. Ela só ensina o nosso sistema de defesa a reconhecer um vírus ou bactéria, para lutar contra ele se aparecer. A frase do jacaré circulou como piada e boato, mas não tem nenhuma base. O Ministério da Saúde confirma: as vacinas passaram por testes rigorosos e continuam sendo acompanhadas.",
    fonte: { nome: "Ministério da Saúde — Saúde com Ciência", url: L.danos2026 },
  },
  {
    id: "chip",
    icone: "chip",
    mito: "A vacina tem chip, ímã ou 5G para controlar as pessoas.",
    verdade:
      "Falso. A Anvisa afirma que nenhuma vacina contém microchip, ímã, grafeno ou material desconhecido. A agulha da vacina é finíssima: um chip não passaria por ela. E um chip precisaria de bateria e antena para funcionar.",
    fonte: { nome: "Ministério da Saúde — Dúvidas sobre as vacinas", url: L.duvidasCovid },
  },
  {
    id: "dna",
    icone: "dna",
    mito: "A vacina muda o nosso DNA.",
    verdade:
      "Falso. As vacinas de RNA mensageiro não entram no núcleo da célula, onde fica o DNA, e não alteram nossos genes. A mensagem da vacina é usada pela célula e depois desmanchada pelo próprio corpo em poucos dias.",
    fonte: { nome: "Ministério da Saúde — Saúde com Ciência", url: L.danos2026 },
  },
  {
    id: "autismo",
    icone: "crianca",
    mito: "Vacina causa autismo.",
    verdade:
      "Falso. Essa ideia veio de um estudo de 1998 que tinha erros graves e foi retirado pela revista que o publicou. Pesquisas com centenas de milhares de crianças, no mundo todo, não encontraram nenhuma ligação entre vacinas e autismo.",
    fonte: { nome: "Ministério da Saúde — Perguntas sobre vacinação", url: L.faq },
  },
  {
    id: "aids",
    icone: "virus",
    mito: "A vacina da Covid-19 causa aids.",
    verdade:
      "Falso. O HIV, vírus que causa a aids, não faz parte de nenhuma vacina. Não existe forma biológica de a vacina provocar aids. As vacinas usadas no SUS só são liberadas pela Anvisa depois de estudos com milhares de voluntários.",
    fonte: { nome: "Ministério da Saúde — Vacina não causa aids", url: L.aids },
  },
  {
    id: "gripe",
    icone: "termometro",
    mito: "A vacina da gripe dá gripe.",
    verdade:
      "Falso. A vacina da gripe é feita com vírus inativado, ou seja, morto. Ele não consegue causar a doença. Pode dar um pouco de dor no braço ou febre baixa por um ou dois dias: é o corpo aprendendo a se defender.",
    fonte: { nome: "Biblioteca Virtual em Saúde — Ministério da Saúde", url: L.oitoMitos },
  },
  {
    id: "fertilidade",
    icone: "familia",
    mito: "A vacina deixa a pessoa sem poder ter filhos.",
    verdade:
      "Falso. Não há nenhuma prova científica de que vacinas causem infertilidade. Gestantes, inclusive, fazem parte dos grupos que o Ministério da Saúde recomenda vacinar, para proteger a mãe e o bebê.",
    fonte: { nome: "Ministério da Saúde — Saúde com Ciência", url: L.danos2026 },
  },
  {
    id: "varias",
    icone: "seringa",
    mito: "Tomar várias vacinas no mesmo dia faz mal.",
    verdade:
      "Falso. O corpo de uma criança encontra milhares de micróbios todo dia, brincando e comendo. Tomar mais de uma vacina no mesmo dia é seguro, não aumenta as reações e evita mais idas ao posto.",
    fonte: { nome: "Ministério da Saúde — Perguntas sobre vacinação", url: L.faq },
  },
  {
    id: "sumiu",
    icone: "escudo",
    mito: "Essas doenças já sumiram, não preciso mais vacinar.",
    verdade:
      "Elas só ficaram raras porque muita gente se vacinou. Os vírus continuam circulando em outros lugares e voltam quando a vacinação cai, como aconteceu com o sarampo no Brasil a partir de 2018.",
    fonte: { nome: "Ministério da Saúde — Perguntas sobre vacinação", url: L.faq },
  },
];

// Perguntas do jogo "Mito ou Verdade?"
export const quiz = [
  { frase: "A vacina da gripe pode causar gripe.", verdade: false, explica: "A vacina usa vírus inativado (morto), que não causa a doença." },
  { frase: "Graças às vacinas, a varíola foi eliminada do mundo.", verdade: true, explica: "A varíola foi erradicada com a vacinação em massa. Foi uma das maiores vitórias da saúde." },
  { frase: "Vacina tem chip para rastrear as pessoas.", verdade: false, explica: "A Anvisa confirma: nenhuma vacina contém chip, ímã ou grafeno." },
  { frase: "Febre baixa e dor no braço depois da vacina podem acontecer.", verdade: true, explica: "São reações leves e passam em um ou dois dias. É o corpo aprendendo a se defender." },
  { frase: "Vacina causa autismo.", verdade: false, explica: "O estudo que dizia isso foi desmentido e retirado. Pesquisas enormes não acharam nenhuma ligação." },
  { frase: "Quando muita gente se vacina, protege também quem não pode tomar a vacina.", verdade: true, explica: "Com o vírus circulando menos, bebês e pessoas doentes ficam mais protegidos." },
];

// Dicas para reconhecer uma notícia falsa
export const dicas = [
  { t: "Desconfie do susto", d: "Mensagem com título alarmante, letras maiúsculas e muitos pontos de exclamação costuma ser boato." },
  { t: "Veja quem disse", d: "Procure o nome do autor e do site. Sem fonte clara, não confie." },
  { t: "Confira em site oficial", d: "Pesquise o assunto no site do Ministério da Saúde, da Fiocruz ou do Butantan." },
  { t: "Na dúvida, não repasse", d: "Compartilhar boato no grupo da família também espalha a mentira." },
];

// Links oficiais úteis
export const links = [
  { nome: "Saúde com Ciência", desc: "Programa do Ministério da Saúde contra a desinformação", url: "https://www.gov.br/saudecomciencia" },
  { nome: "Calendário de vacinação", desc: "Quais vacinas tomar em cada idade, de graça no SUS", url: "https://www.gov.br/saude/pt-br/vacinacao/calendario" },
  { nome: "Perguntas sobre vacinação", desc: "Respostas oficiais aos mitos mais comuns", url: "https://www.gov.br/saude/pt-br/vacinacao/faq" },
  { nome: "Como identificar desinformação", desc: "Cartilha do Ministério da Saúde", url: "https://www.gov.br/saude/pt-br/assuntos/saude-com-ciencia/cartilha-como-identificar-e-combater-a-desinformacao-em-saude" },
  { nome: "Recebeu um boato? Envie para análise", desc: "O Ministério checa conteúdos suspeitos", url: "https://www.gov.br/saude/pt-br/assuntos/saude-com-ciencia/envie-conteudo-para-analise" },
  { nome: "Como denunciar fake news", desc: "Passo a passo para cada rede social", url: "https://www.gov.br/saude/pt-br/assuntos/saude-com-ciencia/como-denunciar" },
  { nome: "Segurança das vacinas", desc: "Como o Brasil acompanha as reações às vacinas", url: L.esavi },
  { nome: "Disque Saúde 136", desc: "Ouvidoria do SUS, ligação gratuita", url: "https://www.gov.br/saude/pt-br/canais-de-atendimento/ouvsus" },
];
