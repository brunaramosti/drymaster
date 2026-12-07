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
  fitas:      "Fitas e Telas",
  fixacao:    "Fixação e Acabamento",
  ferramentas:"Ferramentas e Acessórios",
  telhas:     "Telhas Metálicas",
  solar:      "Estruturas Solares"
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
    img: "assets/img/produtos/placa-glasroc-x.jpg",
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
  },

  /* ---------- Drywall: chapas, perfis e acessórios ---------- */
  {
    id: "chapa-rf", nome: "Chapa Resistente ao Fogo (RF)", categoria: "drywall",
    img: "assets/img/produtos/placa-rf.jpg",
    resumo: "Chapa rosa para paredes e forros que exigem proteção contra fogo.",
    descricao: "Placa de gesso com fibras de vidro e aditivos no núcleo, indicada para paredes e forros que precisam de maior resistência ao fogo, como shafts, escadas, corredores e saídas de emergência."
  },
  {
    id: "guia-drywall", nome: "Guia para Drywall", categoria: "drywall",
    img: "assets/img/produtos/guia-drywall.jpg",
    resumo: "Perfil em U que fixa a parede de drywall no piso e no teto.",
    descricao: "Perfil em aço galvanizado em formato U, fixado no piso e no teto para receber os montantes e definir o alinhamento das paredes de drywall."
  },
  {
    id: "montante-drywall", nome: "Montante para Drywall", categoria: "drywall",
    img: "assets/img/produtos/montante-drywall.jpg",
    resumo: "Perfil vertical que forma a estrutura das paredes.",
    descricao: "Perfil em aço galvanizado encaixado nas guias, formando a estrutura vertical das paredes de drywall onde as chapas são parafusadas."
  },
  {
    id: "perfil-f530", nome: "Perfil F530", categoria: "drywall",
    img: "assets/img/produtos/perfil-f530.jpg",
    resumo: "Perfil para a estrutura de forros de drywall.",
    descricao: "Perfil em aço galvanizado usado na estrutura de forros de drywall, suspenso por reguladores e tirantes, onde as chapas de gesso são parafusadas."
  },
  {
    id: "perfil-cartola", nome: "Perfil Cartola (Ômega)", categoria: "drywall",
    img: "assets/img/produtos/perfil-cartola.jpg",
    resumo: "Perfil para revestimento de paredes e estrutura de forros.",
    descricao: "Perfil em aço galvanizado em formato de cartola, usado para revestir paredes de alvenaria com chapas de drywall e como estrutura secundária em forros e fachadas."
  },
  {
    id: "tabica", nome: "Tabica", categoria: "drywall",
    img: "assets/img/produtos/tabica.jpg",
    resumo: "Acabamento entre forro e parede com junta de sombra.",
    descricao: "Perfil metálico de acabamento instalado no encontro do forro com a parede, criando uma junta de sombra (negativo) com visual limpo e moderno."
  },
  {
    id: "cantoneira-metalica", nome: "Cantoneira Metálica", categoria: "drywall",
    img: "assets/img/produtos/cantoneira-metalica.jpg",
    resumo: "Perfil em L para acabamento de forros junto às paredes.",
    descricao: "Cantoneira em aço galvanizado em formato L, usada no perímetro de forros para apoio e acabamento junto às paredes."
  },
  {
    id: "cantoneira-perfurada", nome: "Cantoneira Perfurada", categoria: "drywall",
    img: "assets/img/produtos/cantoneira-perfurada.jpg",
    resumo: "Protege e alinha cantos vivos antes da massa.",
    descricao: "Cantoneira metálica perfurada aplicada nos cantos externos das paredes, garantindo arestas retas e protegidas contra impactos. As perfurações ajudam a aderência da massa."
  },
  {
    id: "cantoneira-pvc", nome: "Cantoneira de PVC", categoria: "drywall",
    img: "assets/img/produtos/cantoneira-pvc.jpg",
    resumo: "Acabamento de cantos leve e que não enferruja.",
    descricao: "Cantoneira em PVC para proteção e acabamento de cantos de paredes e forros, indicada também para áreas úmidas por não sofrer corrosão."
  },
  {
    id: "regulador-f530", nome: "Regulador F530", categoria: "drywall",
    img: "assets/img/produtos/regulador-f530.jpg",
    resumo: "Suspende e nivela o perfil F530 na altura certa.",
    descricao: "Peça metálica que une o perfil F530 ao tirante (arame ou vergalhão), permitindo ajustar a altura e o nivelamento do forro."
  },
  {
    id: "regulador-anao", nome: "Regulador Anão", categoria: "drywall",
    img: "assets/img/produtos/regulador-anao.jpg",
    resumo: "Fixação do F530 em forros próximos à laje.",
    descricao: "Suporte metálico curto para fixar o perfil F530 em forros rebaixados a pouca distância da laje ou da estrutura."
  },
  {
    id: "emenda-f530", nome: "Emenda para Perfil F530", categoria: "drywall",
    img: "assets/img/produtos/emenda-f530.jpg",
    resumo: "Une dois perfis F530 mantendo o alinhamento.",
    descricao: "Peça metálica que faz a emenda entre perfis F530, prolongando a estrutura do forro sem perder o alinhamento."
  },
  {
    id: "alcapao", nome: "Alçapão para Forro", categoria: "drywall",
    img: "assets/img/produtos/alcapao.jpg",
    resumo: "Abertura de inspeção para forros de drywall.",
    descricao: "Moldura com tampa para criar acesso de inspeção no forro, facilitando a manutenção de instalações elétricas, hidráulicas e de ar-condicionado."
  },
  {
    id: "massa-fina", nome: "Massa Fina para Drywall", categoria: "drywall",
    img: "assets/img/produtos/massa-fina.jpg",
    resumo: "Massa pronta para acabamento liso antes da pintura.",
    descricao: "Massa pronta de textura fina para o acabamento final de paredes e forros de drywall, deixando a superfície lisa e preparada para a pintura."
  },
  {
    id: "massa-po-gypsum", nome: "Massa em Pó para Drywall", categoria: "drywall",
    img: "assets/img/produtos/massa-po-gypsum.jpg",
    resumo: "Massa em pó para tratamento de juntas, preparada na obra.",
    descricao: "Massa em pó para tratamento de juntas e acabamento de chapas de drywall. É preparada com água na obra, na consistência ideal para cada etapa."
  },
  {
    id: "gesso-cola", nome: "Gesso Cola", categoria: "drywall",
    img: "assets/img/produtos/gesso-cola.jpg",
    resumo: "Cola à base de gesso para placas, sancas e molduras.",
    descricao: "Adesivo à base de gesso para colagem de placas de gesso, sancas, molduras e peças decorativas, com boa aderência e fácil preparo."
  },

  /* ---------- Placas especiais ---------- */
  {
    id: "placa-fortissima", nome: "Placa Fortíssima", categoria: "especiais",
    img: "assets/img/produtos/placa-fortissima.jpg",
    resumo: "Placa de alta resistência para paredes sujeitas a impactos.",
    descricao: "Placa de gesso de alta resistência mecânica, indicada para áreas de grande circulação e paredes que recebem impactos ou cargas, como corredores, escolas e hospitais."
  },
  {
    id: "placa-performa", nome: "Placa Performa", categoria: "especiais",
    img: "assets/img/produtos/placa-performa.jpg",
    resumo: "Placa de alto desempenho acústico e mecânico.",
    descricao: "Placa de gesso de alta densidade, com melhor desempenho acústico e maior resistência a impactos que a chapa standard."
  },
  {
    id: "painel-wall", nome: "Painel Wall", categoria: "especiais",
    img: "assets/img/produtos/painel-wall.jpg",
    resumo: "Painel com miolo de madeira para pisos secos e mezaninos.",
    descricao: "Painel com miolo de madeira e faces cimentícias, muito resistente, indicado para pisos secos, mezaninos, divisórias e fechamentos."
  },
  {
    id: "placa-osb", nome: "Placa OSB", categoria: "steel",
    img: "assets/img/produtos/placa-osb.jpg",
    resumo: "Chapa de madeira orientada para fechamentos e contraventamento.",
    descricao: "Painel de tiras de madeira orientadas e prensadas, usado em Light Steel Frame para fechamento estrutural, contraventamento, bases de cobertura e pisos."
  },

  /* ---------- Light Steel Frame ---------- */
  {
    id: "guia-lsf", nome: "Guia Estrutural LSF", categoria: "steel",
    img: "assets/img/produtos/guia-lsf.jpg",
    resumo: "Perfil U estrutural para a base e o topo dos painéis.",
    descricao: "Perfil estrutural em aço galvanizado que recebe os montantes nas extremidades dos painéis de Light Steel Frame."
  },
  {
    id: "montante-lsf", nome: "Montante Estrutural LSF", categoria: "steel",
    img: "assets/img/produtos/montante-lsf.jpg",
    resumo: "Perfil Ue estrutural para paredes portantes.",
    descricao: "Perfil estrutural em aço galvanizado que forma as paredes portantes do Light Steel Frame, dimensionado para receber as cargas da edificação."
  },
  {
    id: "membrana-hidrofuga", nome: "Membrana Hidrófuga", categoria: "steel",
    img: "assets/img/produtos/membrana-hidrofuga.jpg",
    resumo: "Barreira contra água e vento que deixa a parede respirar.",
    descricao: "Membrana aplicada sobre o fechamento externo (OSB ou placa) no Light Steel Frame, protegendo contra água e vento e permitindo a saída do vapor."
  },
  {
    id: "base-coat-holdflex", nome: "Base Coat Holdflex", categoria: "steel",
    img: "assets/img/produtos/base-coat-holdflex.jpg",
    resumo: "Argamassa para tratamento de juntas e revestimento de fachadas.",
    descricao: "Argamassa base coat para tratamento de juntas e revestimento de placas cimentícias e OSB em fachadas de Light Steel Frame, aplicada com tela de reforço."
  },
  {
    id: "base-coat-placlux", nome: "Base Coat em Pó Placlux", categoria: "steel",
    img: "assets/img/produtos/base-coat-placlux.jpg",
    resumo: "Base coat em pó para fachadas e áreas externas.",
    descricao: "Argamassa em pó para revestimento e tratamento de juntas de placas cimentícias, preparada na obra, indicada para fachadas e áreas externas."
  },
  {
    id: "base-coat-placo", nome: "Base Coat Placo Fachada Rápida", categoria: "steel",
    img: "assets/img/produtos/base-coat-placo.jpg",
    resumo: "Argamassa de secagem rápida para fachadas em construção a seco.",
    descricao: "Argamassa cimentícia para revestimento de fachadas em sistemas de construção a seco, de fácil aplicação e secagem rápida."
  },
  {
    id: "base-coat-balde", nome: "Base Coat Pronto (Balde)", categoria: "steel",
    img: "assets/img/produtos/base-coat-balde.jpg",
    resumo: "Base coat pronto para uso, sem necessidade de mistura.",
    descricao: "Base coat pronto em balde para tratamento de juntas e revestimento de placas cimentícias, sem preparo e com rendimento uniforme."
  },
  {
    id: "massa-cimenticia", nome: "Massa Cimentícia Gyptop", categoria: "steel",
    img: "assets/img/produtos/massa-cimenticia.jpg",
    resumo: "Massa para juntas de placas cimentícias.",
    descricao: "Massa cimentícia pronta para tratamento de juntas e acabamento de placas cimentícias em áreas internas e externas."
  },
  {
    id: "massa-cimenticia-holdflex", nome: "Massa Cimentícia Holdflex", categoria: "steel",
    img: "assets/img/produtos/massa-cimenticia-holdflex.jpg",
    resumo: "Massa pronta para tratamento de juntas de placas cimentícias.",
    descricao: "Massa cimentícia pronta da Holdflex para tratamento de juntas de placas cimentícias, com boa aderência e resistência à umidade."
  },
  {
    id: "pingadeira-pvc", nome: "Pingadeira de PVC com Tela", categoria: "steel",
    img: "assets/img/produtos/pingadeira-pvc.jpg",
    resumo: "Acabamento que afasta a água da chuva das fachadas.",
    descricao: "Perfil de PVC com tela de fibra de vidro para arestas de fachadas, vãos e beirais, formando uma pingadeira que evita que a água escorra pela parede."
  },

  /* ---------- Forros modulares ---------- */
  {
    id: "longarina-tf38", nome: "Longarina T F38", categoria: "forros",
    img: "assets/img/produtos/longarina-tf38.jpg",
    resumo: "Perfil principal da estrutura de forros modulares.",
    descricao: "Perfil T principal em aço pintado de branco para estrutura de forros modulares, suspenso por tirantes e reguladores."
  },
  {
    id: "travessa-tf39", nome: "Travessa T F39", categoria: "forros",
    img: "assets/img/produtos/travessa-tf39.jpg",
    resumo: "Perfil secundário que forma a modulação do forro.",
    descricao: "Perfil T secundário em aço pintado de branco, encaixado nas longarinas para formar a modulação das placas do forro."
  },
  {
    id: "forro-eps", nome: "Placa de Forro em EPS", categoria: "forros",
    img: "assets/img/produtos/forro-eps.jpg",
    resumo: "Placa leve e isolante para forros modulares.",
    descricao: "Placa de EPS (isopor) para forros modulares, leve, fácil de instalar e com boa capacidade de isolamento térmico."
  },

  /* ---------- Isolamentos ---------- */
  {
    id: "la-de-rocha", nome: "Lã de Rocha em Rolo", categoria: "isolamento",
    img: "assets/img/produtos/la-de-rocha.jpg",
    resumo: "Isolamento térmico e acústico incombustível.",
    descricao: "Manta de lã de rocha para isolamento térmico e acústico de paredes, forros e coberturas, com ótimo desempenho e resistência ao fogo."
  },
  {
    id: "painel-la-de-rocha", nome: "Painel de Lã de Rocha", categoria: "isolamento",
    img: "assets/img/produtos/painel-la-de-rocha.jpg",
    resumo: "Painel rígido para isolamento acústico de alto desempenho.",
    descricao: "Painel rígido de lã de rocha para paredes de drywall, forros e casas de máquinas, com alto desempenho acústico e térmico."
  },
  {
    id: "la-pet", nome: "Lã de PET", categoria: "isolamento",
    img: "assets/img/produtos/la-pet.jpg",
    resumo: "Isolamento acústico feito de garrafas PET recicladas.",
    descricao: "Manta de poliéster (PET reciclado) para isolamento termoacústico de paredes e forros. Não causa coceira e é fácil de manusear."
  },

  /* ---------- Fitas e telas ---------- */
  {
    id: "fita-papel-junta", nome: "Fita de Papel para Juntas", categoria: "fitas",
    img: "assets/img/produtos/fita-papel-junta.jpg",
    resumo: "Fita microperfurada para tratamento de juntas de drywall.",
    descricao: "Fita de papel microperfurada aplicada com massa sobre as juntas entre chapas de drywall, evitando trincas no acabamento."
  },
  {
    id: "fita-papel-canto", nome: "Fita de Papel para Cantos", categoria: "fitas",
    img: "assets/img/produtos/fita-papel-canto.jpg",
    resumo: "Fita com reforço metálico para cantos e quinas.",
    descricao: "Fita de papel com lâminas metálicas para reforço de cantos internos e externos, garantindo arestas retas e resistentes."
  },
  {
    id: "fita-telada-azul", nome: "Fita Telada para Juntas (Azul)", categoria: "fitas",
    img: "assets/img/produtos/fita-telada-azul.jpg",
    resumo: "Fita autoadesiva de fibra de vidro para juntas.",
    descricao: "Fita telada autoadesiva de fibra de vidro para tratamento de juntas e reparos em drywall, de aplicação rápida."
  },
  {
    id: "fita-telada-branca", nome: "Fita Telada para Juntas (Branca)", categoria: "fitas",
    img: "assets/img/produtos/fita-telada-branca.jpg",
    resumo: "Fita autoadesiva em fibra de vidro para reparos e juntas.",
    descricao: "Fita telada autoadesiva de fibra de vidro, usada no tratamento de juntas e no reparo de trincas em paredes e forros."
  },
  {
    id: "fita-telada-cimenticia", nome: "Fita Telada para Placa Cimentícia", categoria: "fitas",
    img: "assets/img/produtos/fita-telada-cimenticia.jpg",
    resumo: "Fita de fibra de vidro álcali-resistente para placas cimentícias.",
    descricao: "Fita telada resistente à alcalinidade para tratamento de juntas entre placas cimentícias em fachadas e áreas molhadas."
  },
  {
    id: "tela-reforco", nome: "Tela de Reforço", categoria: "fitas",
    img: "assets/img/produtos/tela-reforco.jpg",
    resumo: "Tela de fibra de vidro para reforço do base coat.",
    descricao: "Tela de fibra de vidro aplicada junto com o base coat em toda a superfície da fachada, aumentando a resistência a trincas."
  },
  {
    id: "fita-acustica", nome: "Fita de Banda Acústica", categoria: "fitas",
    img: "assets/img/produtos/fita-acustica.jpg",
    resumo: "Fita de espuma para isolar guias e montantes.",
    descricao: "Fita adesiva de espuma aplicada nas guias e montantes em contato com piso, teto e paredes, reduzindo a passagem de som e vibração."
  },
  {
    id: "fita-contraventamento", nome: "Fita de Contraventamento", categoria: "steel",
    img: "assets/img/produtos/fita-contraventamento.jpg",
    resumo: "Fita de aço galvanizado para travamento de painéis LSF.",
    descricao: "Fita metálica galvanizada fixada em diagonal nos painéis de Light Steel Frame para contraventamento e estabilidade da estrutura."
  },
  {
    id: "fita-dupla-face", nome: "Fita Dupla Face", categoria: "fitas",
    img: "assets/img/produtos/fita-dupla-face.jpg",
    resumo: "Fita de alta fixação para montagem e acabamentos.",
    descricao: "Fita dupla face de alta aderência para fixação de acabamentos, perfis leves e peças em geral."
  },

  /* ---------- Fixação ---------- */
  {
    id: "parafuso-gn", nome: "Parafuso GN (Chapa/Perfil)", categoria: "fixacao",
    img: "assets/img/produtos/parafuso-gn.jpg",
    resumo: "Parafuso ponta agulha para fixar chapas de drywall nos perfis.",
    descricao: "Parafuso fosfatizado com cabeça trombeta e ponta agulha, usado para fixar chapas de gesso nos perfis de drywall."
  },
  {
    id: "parafuso-ponta-broca", nome: "Parafuso Ponta Broca Cabeça Lentilha", categoria: "fixacao",
    img: "assets/img/produtos/parafuso-ponta-broca.jpg",
    resumo: "Para fixar perfil com perfil (metal-metal).",
    descricao: "Parafuso autobrocante com cabeça lentilha para união entre perfis metálicos de drywall e Light Steel Frame."
  },
  {
    id: "parafuso-asa", nome: "Parafuso Ponta Broca com Asas", categoria: "fixacao",
    img: "assets/img/produtos/parafuso-asa.jpg",
    resumo: "Para fixar placas espessas e madeira em perfis metálicos.",
    descricao: "Parafuso autobrocante com aletas que abrem o furo no material antes de chegar ao perfil, indicado para fixar OSB, madeira e placas espessas sobre aço."
  },
  {
    id: "parafuso-cimenticia", nome: "Parafuso para Placa Cimentícia", categoria: "fixacao",
    img: "assets/img/produtos/parafuso-cimenticia.jpg",
    resumo: "Parafuso autobrocante para fixar placas cimentícias.",
    descricao: "Parafuso ponta broca com cabeça escareadora, próprio para fixar placas cimentícias em perfis metálicos sem quebrar as bordas."
  },
  {
    id: "parafuso-glasroc", nome: "Parafuso para Placa Glasroc", categoria: "fixacao",
    img: "assets/img/produtos/parafuso-glasroc.jpg",
    resumo: "Parafuso ponta broca para placas de fachada.",
    descricao: "Parafuso autobrocante com tratamento anticorrosivo para fixação de placas Glasroc e placas de fachada em perfis metálicos."
  },
  {
    id: "parafuso-painel-wall", nome: "Parafuso para Painel Wall", categoria: "fixacao",
    img: "assets/img/produtos/parafuso-painel-wall.png",
    resumo: "Parafuso autobrocante longo para fixação do Painel Wall.",
    descricao: "Parafuso ponta broca de comprimento adequado para atravessar o Painel Wall e fixá-lo na estrutura metálica."
  },
  {
    id: "parafuso-telha", nome: "Parafuso Autobrocante para Telha", categoria: "fixacao",
    img: "assets/img/produtos/parafuso-telha.jpg",
    resumo: "Cabeça sextavada com arruela de vedação.",
    descricao: "Parafuso autobrocante com cabeça sextavada e arruela de vedação, para fixação de telhas metálicas e chapas em estruturas de aço."
  },
  {
    id: "parafuso-bicromatizado", nome: "Parafuso Bicromatizado", categoria: "fixacao",
    img: "assets/img/produtos/parafuso-bicromatizado.jpg",
    resumo: "Parafuso para madeira com proteção contra corrosão.",
    descricao: "Parafuso com acabamento bicromatizado (dourado), resistente à corrosão, para fixação em madeira e com buchas."
  },
  {
    id: "parafuso-com-bucha", nome: "Parafuso com Bucha", categoria: "fixacao",
    img: "assets/img/produtos/parafuso-com-bucha.jpg",
    resumo: "Conjunto de parafuso e bucha para alvenaria.",
    descricao: "Kit de parafuso com bucha plástica para fixação de guias, cantoneiras e objetos em paredes de alvenaria e concreto."
  },
  {
    id: "gancho-olhal", nome: "Gancho Olhal com Bucha", categoria: "fixacao",
    img: "assets/img/produtos/gancho-olhal.jpg",
    resumo: "Ponto de ancoragem para tirantes e suspensões.",
    descricao: "Parafuso com olhal e bucha para criar pontos de ancoragem na laje, usado na suspensão de forros com arame ou tirantes."
  },
  {
    id: "bucha-basculante", nome: "Bucha Basculante para Drywall", categoria: "fixacao",
    img: "assets/img/produtos/bucha-basculante.jpg",
    resumo: "Bucha que abre atrás da chapa para fixar objetos.",
    descricao: "Bucha de nylon que se abre por trás da chapa de gesso, permitindo fixar quadros, prateleiras e acessórios em paredes de drywall."
  },
  {
    id: "bucha-anel", nome: "Bucha de Nylon com Anel", categoria: "fixacao",
    img: "assets/img/produtos/bucha-anel.jpg",
    resumo: "Bucha com aletas de travamento para alvenaria.",
    descricao: "Bucha de nylon com aletas e anel de travamento, que impede o giro dentro do furo e garante uma fixação firme em alvenaria e concreto."
  },
  {
    id: "parabolt", nome: "Chumbador Parabolt", categoria: "fixacao",
    img: "assets/img/produtos/parabolt.jpg",
    resumo: "Chumbador mecânico para cargas pesadas em concreto.",
    descricao: "Chumbador de expansão em aço para fixação de estruturas, suportes e cargas pesadas em concreto."
  },
  {
    id: "pino-arruela", nome: "Pino com Arruela", categoria: "fixacao",
    img: "assets/img/produtos/pino-arruela.jpg",
    resumo: "Pino para finca-pino na fixação de guias em concreto.",
    descricao: "Pino de aço com arruela, disparado com finca-pino, para fixação rápida de guias e cantoneiras em concreto e aço."
  },
  {
    id: "pino-clipe", nome: "Pino com Clipe", categoria: "fixacao",
    img: "assets/img/produtos/pino-clipe.jpg",
    resumo: "Pino com clipe para pendurar arames de forro.",
    descricao: "Pino de aço com clipe, fixado com finca-pino na laje, para amarração dos arames de sustentação de forros."
  },
  {
    id: "finca-pino", nome: "Cartucho para Finca-pino", categoria: "fixacao",
    img: "assets/img/produtos/finca-pino.jpg",
    resumo: "Cartuchos em fita para ferramentas de fixação a pólvora.",
    descricao: "Cartuchos em fita (magazinados) para ferramentas de fixação a pólvora, usados para cravar pinos em concreto e aço com rapidez."
  },
  {
    id: "rebite-repuxo", nome: "Rebite de Repuxo", categoria: "fixacao",
    img: "assets/img/produtos/rebite-repuxo.jpg",
    resumo: "Para unir perfis e chapas metálicas.",
    descricao: "Rebite de alumínio de repuxo (pop) para união de perfis e chapas metálicas, aplicado com rebitador."
  },
  {
    id: "arame", nome: "Arame Galvanizado", categoria: "fixacao",
    img: "assets/img/produtos/arame.jpg",
    resumo: "Arame para suspensão de forros e amarrações.",
    descricao: "Arame de aço galvanizado para suspensão de forros, amarrações e usos gerais na obra."
  },
  {
    id: "broca-sds", nome: "Broca SDS", categoria: "fixacao",
    img: "assets/img/produtos/broca-sds.jpg",
    resumo: "Broca para furar concreto com martelete.",
    descricao: "Broca com encaixe SDS e ponta de metal duro para furar concreto e alvenaria com martelete."
  },
  {
    id: "bit-phillips", nome: "Bit Phillips", categoria: "fixacao",
    img: "assets/img/produtos/bit-phillips.jpg",
    resumo: "Ponteira para parafusadeira.",
    descricao: "Bit Phillips em aço para parafusadeiras, usado na fixação de parafusos de drywall e Light Steel Frame."
  },

  /* ---------- Ferramentas e acessórios ---------- */
  {
    id: "alicate-puncionador", nome: "Alicate Puncionador", categoria: "ferramentas",
    img: "assets/img/produtos/alicate-puncionador.jpg",
    resumo: "Une guias e montantes sem parafuso.",
    descricao: "Alicate que prende guias e montantes de drywall por puncionamento, agilizando a montagem da estrutura sem uso de parafusos."
  },
  {
    id: "tesoura-aviacao", nome: "Tesoura de Aviação", categoria: "ferramentas",
    img: "assets/img/produtos/tesoura-aviacao.jpg",
    resumo: "Para cortar perfis e chapas metálicas.",
    descricao: "Tesoura para corte de perfis de aço galvanizado e chapas finas, com cabos ergonômicos."
  },
  {
    id: "espatula", nome: "Espátula", categoria: "ferramentas",
    img: "assets/img/produtos/espatula.jpg",
    resumo: "Para aplicar massa e tratar juntas.",
    descricao: "Espátula de aço com cabo emborrachado para aplicação de massa, tratamento de juntas e acabamento."
  },
  {
    id: "estilete", nome: "Estilete", categoria: "ferramentas",
    img: "assets/img/produtos/estilete.jpg",
    resumo: "Para cortar chapas de gesso com precisão.",
    descricao: "Estilete profissional com lâmina retrátil, indispensável para o corte de chapas de drywall."
  },
  {
    id: "trena", nome: "Trena de Aço", categoria: "ferramentas",
    img: "assets/img/produtos/trena.jpg",
    resumo: "Medição precisa no dia a dia da obra.",
    descricao: "Trena com fita de aço e trava, para medições rápidas e precisas na obra."
  },
  {
    id: "linha-giz", nome: "Linha de Giz (Batedor)", categoria: "ferramentas",
    img: "assets/img/produtos/linha-giz.jpg",
    resumo: "Marca linhas retas no piso, parede e teto.",
    descricao: "Batedor de linha com giz para marcação do alinhamento de guias, paredes e forros."
  },
  {
    id: "lona-preta", nome: "Lona Preta", categoria: "ferramentas",
    img: "assets/img/produtos/lona-preta.jpg",
    resumo: "Proteção de pisos, materiais e áreas da obra.",
    descricao: "Lona plástica preta para proteção de pisos, cobertura de materiais e isolamento de áreas durante a obra."
  },
  {
    id: "corda", nome: "Corda", categoria: "ferramentas",
    img: "assets/img/produtos/corda.jpg",
    resumo: "Corda resistente para amarração e içamento.",
    descricao: "Corda trançada resistente para amarração de cargas, içamento de materiais e usos gerais na obra."
  },

  /* ---------- Telhas metálicas ---------- */
  {
    id: "telha-tp25", nome: "Telha Trapezoidal TP25", categoria: "telhas",
    img: "assets/img/produtos/telha-tp25.jpg",
    resumo: "Telha metálica de onda baixa para coberturas e fechamentos.",
    descricao: "Telha trapezoidal em aço galvalume, leve e durável, para coberturas e fechamentos laterais de residências, galpões e comércios."
  },
  {
    id: "telha-tp40", nome: "Telha Trapezoidal TP40", categoria: "telhas",
    img: "assets/img/produtos/telha-tp40.jpg",
    resumo: "Onda mais alta para vãos maiores.",
    descricao: "Telha trapezoidal em aço com perfil mais alto, que vence vãos maiores entre apoios. Indicada para galpões e grandes coberturas."
  },
  {
    id: "telha-ondulada", nome: "Telha Ondulada", categoria: "telhas",
    img: "assets/img/produtos/telha-ondulada.jpg",
    resumo: "Telha metálica de perfil ondulado tradicional.",
    descricao: "Telha metálica de perfil ondulado para coberturas e fechamentos, leve, resistente e de fácil instalação."
  },
  {
    id: "telha-colorida", nome: "Telha Trapezoidal Colorida", categoria: "telhas",
    img: "assets/img/produtos/telha-colorida.jpg",
    resumo: "Telha pré-pintada em várias cores.",
    descricao: "Telha trapezoidal pré-pintada, disponível em diversas cores, que une proteção e acabamento estético para fachadas e coberturas."
  },
  {
    id: "telha-sanduiche", nome: "Telha Termoacústica Sanduíche", categoria: "telhas",
    img: "assets/img/produtos/telha-sanduiche.jpg",
    resumo: "Duas chapas com núcleo isolante para conforto térmico.",
    descricao: "Telha composta por duas chapas metálicas com núcleo isolante, reduzindo o calor e o ruído da chuva no ambiente."
  },
  {
    id: "telha-termo-manta", nome: "Telha Térmica com Manta", categoria: "telhas",
    img: "assets/img/produtos/telha-termo-manta.jpg",
    resumo: "Telha com manta na face inferior para reduzir o calor.",
    descricao: "Telha trapezoidal com manta aplicada na face inferior, que melhora o isolamento térmico e diminui a condensação."
  },
  {
    id: "cumeeira", nome: "Cumeeira", categoria: "telhas",
    img: "assets/img/produtos/cumeeira.jpg",
    resumo: "Acabamento para o encontro das águas do telhado.",
    descricao: "Peça metálica de acabamento instalada no topo do telhado, no encontro das águas, garantindo a vedação da cobertura."
  },

  /* ---------- Estruturas solares ---------- */
  {
    id: "solar-mono-poste", nome: "Estrutura Solar Mono-Poste", categoria: "solar",
    img: "assets/img/produtos/solar-mono-poste.jpg",
    resumo: "Estrutura de solo com um poste por apoio.",
    descricao: "Estrutura metálica de solo com apoio em poste único para instalação de painéis fotovoltaicos em terrenos e áreas abertas."
  },
  {
    id: "solar-bi-poste", nome: "Estrutura Solar Bi-Poste", categoria: "solar",
    img: "assets/img/produtos/solar-bi-poste.jpg",
    resumo: "Estrutura de solo com dois postes para usinas solares.",
    descricao: "Estrutura metálica de solo com dois postes por apoio, indicada para usinas e grandes arranjos de painéis fotovoltaicos."
  },
  {
    id: "carport-solar", nome: "Carport Solar", categoria: "solar",
    img: "assets/img/produtos/carport-solar.jpg",
    resumo: "Cobertura para estacionamento que gera energia.",
    descricao: "Estrutura metálica de cobertura para estacionamentos com painéis fotovoltaicos, que protege os veículos e gera energia ao mesmo tempo."
  },
  {
    id: "abrigo-inversor", nome: "Abrigo para Inversores", categoria: "solar",
    img: "assets/img/produtos/abrigo-inversor.jpg",
    resumo: "Estrutura coberta para inversores e quadros elétricos.",
    descricao: "Estrutura metálica com cobertura para proteger inversores e quadros elétricos de usinas solares contra sol e chuva."
  }
];

/* OBRAS — aparecem na página "Nossas Obras" (a seção fica escondida enquanto a lista estiver vazia).
   Coloque as fotos em assets/img/obras/ e copie o modelo abaixo para cada obra:
   {
     titulo: "Hotel Exemplo",
     cidade: "Foz do Iguaçu - PR",
     tipo: "Hotelaria",                       // opcional
     descricao: "Paredes e forros em drywall com isolamento acústico.",
     sistemas: ["Drywall", "Forro", "Lã de rocha"],   // opcional
     img: "assets/img/obras/hotel-exemplo.jpg"
   },                                                                       */
window.OBRAS = [
];

/* OFERTAS — a página inicial mostra as 4 primeiras; a página Ofertas mostra todas.
   preco:   preço da oferta, ex. "R$ 49,90"  (deixe "" para aparecer "Consulte o preço")
   precoDe: preço antigo riscado, opcional, ex. "R$ 59,90"
   unidade: opcional, ex. "/ unidade", "/ balde 30 kg"
   tag:     selo opcional na foto, ex. "Promo"                                    */
window.OFERTAS = [
  { nome: "Chapa Standard", img: "assets/img/produtos/promo-placa.webp", tag: "Promo", preco: "", precoDe: "", unidade: "" },
  { nome: "Massa Drywall 30 kg", img: "assets/img/produtos/promo-massa.webp", preco: "", precoDe: "", unidade: "" },
  { nome: "Perfil Montante", img: "assets/img/produtos/promo-perfis.webp", preco: "", precoDe: "", unidade: "" },
  { nome: "Isolamento Acústico", img: "assets/img/produtos/promo-la.webp", preco: "", precoDe: "", unidade: "" }
];
