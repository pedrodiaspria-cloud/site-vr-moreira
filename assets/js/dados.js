/*
 * Dados do site. Para mudar contato, aviso de protótipo ou produtos, mexa SÓ aqui.
 *
 * Preços: neste protótipo são HIPOTÉTICOS (ilustrativos). Antes de divulgar o site,
 * trocar pelos preços reais e deixar `prototipo: false`.
 */
window.VR = {
  loja: {
    nome: "VR Moreira",
    // Número da logo oficial (PDF) e da sacola. O post "Entrou na Black" mostra
    // 98120-7048: confirmar com a dona qual é o certo.
    whatsapp: "5562981207040",
    whatsappExibicao: "(62) 98120-7040",
    instagram: "vr.moreira",
  },

  // true = mostra a faixa "Protótipo: preços ilustrativos" no topo.
  prototipo: true,

  categorias: [
    { id: "todos", nome: "Todos" },
    { id: "feminino", nome: "Femininos" },
    { id: "masculino", nome: "Masculinos" },
    { id: "arabe", nome: "Árabes" },
    { id: "promocao", nome: "Promoções" },
  ],

  /*
   * Cada produto:
   *   id        identificador único, sem espaço
   *   nome      nome do perfume
   *   marca     fabricante
   *   tipo      ex.: "Eau de Parfum · 100 ml"
   *   categorias lista de ids acima (o "promocao" entra sozinho quando há precoDe)
   *   preco     preço atual (número)
   *   precoDe   preço antigo, para mostrar riscado (opcional)
   *   notas     uma linha sobre o cheiro
   *   foto      caminho da foto (opcional). Sem foto, aparece um frasco desenhado.
   *   frasco    desenho usado quando não há foto: { forma, liquido, tampa }
   *             forma: "quadrado" | "redondo" | "alto" | "gota"
   */
  produtos: [
    {
      id: "sabah-al-ward",
      nome: "Sabah Al Ward",
      marca: "Al Wataniah",
      tipo: "Eau de Parfum · 100 ml",
      categorias: ["feminino", "arabe"],
      preco: 177.5,
      precoDe: 355,
      notas: "Rosa, frutas vermelhas e baunilha. Marcante e envolvente.",
      foto: "assets/img/produtos/sabah-al-ward.jpg",
    },
    {
      id: "sabah-al-ward-sugar",
      nome: "Sabah Al Ward Sugar",
      marca: "Al Wataniah",
      tipo: "Eau de Parfum · 100 ml",
      categorias: ["feminino", "arabe"],
      preco: 177.5,
      precoDe: 355,
      notas: "Doce e floral, com toque de açúcar e frutas.",
      foto: "assets/img/produtos/sabah-sugar.jpg",
    },
    {
      id: "yara",
      nome: "Yara",
      marca: "Lattafa",
      tipo: "Eau de Parfum · 100 ml",
      categorias: ["feminino", "arabe"],
      preco: 219.9,
      notas: "Orquídea, frutas tropicais e baunilha cremosa.",
      frasco: { forma: "redondo", liquido: "#f2b8c6", tampa: "#d8b4c0" },
    },
    {
      id: "asad",
      nome: "Asad",
      marca: "Lattafa",
      tipo: "Eau de Parfum · 100 ml",
      categorias: ["masculino", "arabe"],
      preco: 229.9,
      precoDe: 279.9,
      notas: "Pimenta-preta, tabaco e baunilha. Intenso.",
      frasco: { forma: "quadrado", liquido: "#2a2a2a", tampa: "#c9a15b" },
    },
    {
      id: "khamrah",
      nome: "Khamrah",
      marca: "Lattafa",
      tipo: "Eau de Parfum · 100 ml",
      categorias: ["masculino", "feminino", "arabe"],
      preco: 259.9,
      notas: "Canela, tâmaras e pralinê. Quente e adocicado.",
      frasco: { forma: "alto", liquido: "#7a3b1c", tampa: "#c9a15b" },
    },
    {
      id: "chance",
      nome: "Chance",
      marca: "Chanel",
      tipo: "Eau de Toilette · 100 ml",
      categorias: ["feminino"],
      preco: 899,
      notas: "Floral amadeirado, fresco e elegante.",
      frasco: { forma: "redondo", liquido: "#f0c6a8", tampa: "#e9e1d6" },
    },
    {
      id: "bleu-de-chanel",
      nome: "Bleu de Chanel",
      marca: "Chanel",
      tipo: "Eau de Parfum · 100 ml",
      categorias: ["masculino"],
      preco: 949,
      precoDe: 1049,
      notas: "Cítrico amadeirado, sofisticado para o dia a dia.",
      frasco: { forma: "quadrado", liquido: "#1d2a44", tampa: "#141414" },
    },
    {
      id: "miss-dior",
      nome: "Miss Dior",
      marca: "Dior",
      tipo: "Eau de Parfum · 100 ml",
      categorias: ["feminino"],
      preco: 869,
      notas: "Rosa e lírio do vale, romântico e delicado.",
      frasco: { forma: "quadrado", liquido: "#f2b9a0", tampa: "#ece5dc" },
    },
    {
      id: "jadore",
      nome: "J'adore",
      marca: "Dior",
      tipo: "Eau de Parfum · 100 ml",
      categorias: ["feminino"],
      preco: 899,
      notas: "Buquê floral luminoso, com jasmim e ylang-ylang.",
      frasco: { forma: "gota", liquido: "#e8c46a", tampa: "#c9a15b" },
    },
    {
      id: "si",
      nome: "Sì",
      marca: "Giorgio Armani",
      tipo: "Eau de Parfum · 100 ml",
      categorias: ["feminino"],
      preco: 789,
      precoDe: 859,
      notas: "Cassis, rosa e baunilha. Chique e acolhedor.",
      frasco: { forma: "quadrado", liquido: "#f0b89c", tampa: "#1a1a1a" },
    },
    {
      id: "sauvage",
      nome: "Sauvage",
      marca: "Dior",
      tipo: "Eau de Parfum · 100 ml",
      categorias: ["masculino"],
      preco: 929,
      notas: "Bergamota e ambroxan. Fresco e marcante.",
      frasco: { forma: "alto", liquido: "#3b4f6b", tampa: "#141414" },
    },
    {
      id: "club-de-nuit",
      nome: "Club de Nuit Intense Man",
      marca: "Armaf",
      tipo: "Eau de Toilette · 105 ml",
      categorias: ["masculino", "arabe"],
      preco: 239.9,
      notas: "Abacaxi, bétula e almíscar. Muito fixador.",
      frasco: { forma: "alto", liquido: "#1a1a1a", tampa: "#c0c0c0" },
    },
  ],
};
