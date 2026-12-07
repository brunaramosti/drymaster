/* ==========================================================
   DADOS DO SITE — edite aqui contatos, lojas e produtos
   ========================================================== */

window.SITE = {
  email: "comercial@drymaster.com.br",
  telefone: "(45) 99154-8128",
  lojas: [
    {
      id: "foz",
      cidade: "Foz do Iguaçu",
      whatsapp: "5545991548128",
      endereco: "Rua Luiza Wandcheer, 577 — Jd. Copacabana",
      mapa: "https://maps.google.com/?q=Rua+Luiza+Wandcheer,+577,+Foz+do+Igua%C3%A7u+-+PR"
    },
    {
      id: "toledo",
      cidade: "Toledo",
      whatsapp: "5545991548128",
      endereco: "Centro — Toledo, PR",
      mapa: "https://maps.google.com/?q=Drymaster+Toledo+PR"
    }
  ]
};

window.CATEGORIAS = {
  drywall:    "Sistemas de Drywall",
  steel:      "Light Steel Frame",
  forros:     "Forros Modulares",
  isolamento: "Lãs e Isolamentos",
  especiais:  "Placas Especiais",
  fixacao:    "Fixação e Acabamento"
};

window.PRODUTOS = [
  {
    id: "chapa-standard",
    nome: "Chapa Drywall Standard (ST)",
    categoria: "drywall",
    img: "assets/img/produtos/placa-st.webp",
    resumo: "Ideal para paredes, forros e revestimentos internos em áreas secas.",
    descricao: "Placa de gesso acartonado indicada para uso geral em paredes, forros e revestimentos em áreas secas. Com núcleo de gesso e revestimento de papel cartão, oferece facilidade de instalação e excelente acabamento.",
    specs: [
      ["Espessura", "12,5 mm"],
      ["Largura", "1200 mm"],
      ["Comprimento", "1800 mm ou 2400 mm"],
      ["Peso aproximado", "8,20 kg/m²"],
      ["Tipo de borda", "Borda rebaixada (BR)"]
    ],
    destaque: true
  },
  {
    id: "chapa-ru",
    nome: "Chapa Resistente à Umidade (RU)",
    categoria: "drywall",
    img: "assets/img/produtos/placa-ru.webp",
    resumo: "Chapa verde com aditivos hidrofugantes para banheiros e cozinhas.",
    descricao: "Placa com aditivos hidrofugantes na massa de gesso, indicada para áreas sujeitas à umidade como banheiros, cozinhas e lavanderias."
  },
  {
    id: "perfis-guias-montantes",
    nome: "Perfis Guias e Montantes",
    categoria: "drywall",
    img: "assets/img/produtos/perfis.webp",
    resumo: "Estruturas em aço galvanizado sob rigorosas normas de qualidade.",
    descricao: "Perfis em aço galvanizado para a estrutura de paredes e forros de drywall. Guias, montantes e acessórios para montagem completa do sistema."
  },
  {
    id: "massa-drywall",
    nome: "Massa para Drywall",
    categoria: "drywall",
    img: "assets/img/produtos/massa.webp",
    resumo: "Massa para tratamento de juntas e acabamento de paredes e forros.",
    descricao: "Massas para tratamento de juntas, fixação de fitas e acabamento final de superfícies em drywall. Disponível em balde e saco."
  },
  {
    id: "perfis-lsf",
    nome: "Perfis Estruturais LSF",
    categoria: "steel",
    img: "assets/img/produtos/steel.webp",
    resumo: "Guias e montantes estruturais de alta engenharia galvanizados Z275.",
    descricao: "Perfis estruturais galvanizados para construções em Light Steel Frame: casas, ampliações, mezaninos e fachadas."
  },
  {
    id: "placa-cimenticia",
    nome: "Placas Cimentícias",
    categoria: "steel",
    img: "assets/img/produtos/cimenticia.webp",
    resumo: "Excelente estabilidade dimensional para fechamentos externos e fachadas.",
    descricao: "Placas cimentícias para fechamentos externos, fachadas e áreas molhadas, com ótima estabilidade dimensional e resistência a intempéries."
  },
  {
    id: "forro-mineral",
    nome: "Forros Minerais Modulares",
    categoria: "forros",
    img: "assets/img/produtos/forro-modular.webp",
    resumo: "Alta absorção acústica e atenuação de ruídos para escritórios e comércios.",
    descricao: "Forros modulares minerais para ambientes comerciais e corporativos. Unem design limpo, fácil manutenção e alta absorção acústica."
  },
  {
    id: "la-de-vidro",
    nome: "Lã de Vidro em Rolo / Painel",
    categoria: "isolamento",
    img: "assets/img/produtos/la-vidro.webp",
    resumo: "Isolamento termoacústico indispensável para paredes de drywall eficientes.",
    descricao: "Lãs de vidro, rocha e PET para isolamento térmico e acústico de paredes, forros e coberturas, garantindo o conforto exigido pelas normas."
  },
  {
    id: "placa-glasroc",
    nome: "Placa Glasroc X",
    categoria: "especiais",
    img: "assets/img/produtos/promo-placa.webp",
    resumo: "Tecnologia com fibra de vidro para fachadas e áreas externas.",
    descricao: "Placa com reforço em fibra de vidro, indicada para fachadas, áreas externas e locais com alta exigência de resistência à umidade."
  },
  {
    id: "parafusos",
    nome: "Parafusos e Fixação",
    categoria: "fixacao",
    img: "assets/img/produtos/parafusos.webp",
    resumo: "Parafusos GN, broca, ponta agulha e buchas de ancoragem específicas.",
    descricao: "Parafusos para drywall e LSF (ponta agulha, ponta broca), buchas de ancoragem, arames e demais itens de fixação para montadores."
  }
];

window.OFERTAS = [
  { nome: "Chapa Standard", img: "assets/img/produtos/promo-placa.webp", tag: "Promo" },
  { nome: "Massa Drywall 30 kg", img: "assets/img/produtos/promo-massa.webp" },
  { nome: "Perfil Montante", img: "assets/img/produtos/promo-perfis.webp" },
  { nome: "Isolamento Acústico", img: "assets/img/produtos/promo-la.webp" }
];
