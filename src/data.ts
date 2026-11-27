export const presentationMeta = {
  date: "19/11/2026",
  title: "Check-in",
  brand: "Recanto da Pizza",
  methodology: "R O P R E",
  methodologyFullName: "Resultados • Objetivos • Premissas • Riscos • Entregas",
  period: "1 a 17 de novembro de 2026 (Parcial do mês)",
  agency: "V4 Company",
  client: "Recanto da Pizza"
};

export const agendaSections = [
  { number: "01", title: "Resultados", items: ["Por canal", "Gerais"] },
  { number: "02", title: "Objetivos", items: ["Avanço das OKRs", "Step do Projeto"] },
  { number: "03", title: "Premissas e Riscos", items: [] },
  { number: "04", title: "Entregas", items: ["Realizadas", "Previstas"] }
];

export const financialOverview = {
  eyebrow: "RELATÓRIO DE ANÚNCIOS · META ADS · 1 A 17 DE NOVEMBRO DE 2026 (PARCIAL DO MÊS)",
  title: "Recanto da Pizza — Novembro",
  summary:
    "Em 17 dias, R$ 2.299 investidos geraram 294 pedidos no site e R$ 28.070 em vendas atribuídas aos anúncios. Cada real investido voltou R$ 12,21 em vendas.",
  spend: 2299.23,
  spendFormatted: "R$ 2.299,23",
  spendSub: "1–17 nov",
  orders: 294,
  ordersSub: "atribuídos pelo Meta",
  revenue: 28070,
  revenueFormatted: "R$ 28.070",
  revenueSub: "valor dos pedidos",
  roas: "12,2×",
  roasSub: "vendas ÷ investimento",
  costPerOrder: "R$ 7,82",
  costPerOrderSub: "investimento total ÷ pedidos",
  ticketMedio: "R$ 95,48",
  ticketMedioSub: "vendas ÷ pedidos",
  reach: "36.659",
  impressions: "310.267",
  frequency: "8,46",
  linkClicks: "4.980",
  ctr: "1,6%",
  cpc: "R$ 0,46",
  period: "1 a 17 de novembro de 2026"
};

export const investmentDistribution = {
  title: "Para onde foi o investimento",
  subtitle:
    "Três campanhas rodaram no período. Só a campanha de vendas é otimizada para pedidos; as outras duas compram visitas ao site e ao Instagram para alimentar o público que depois recebe o anúncio de venda.",
  bars: [
    { label: "Vendas", percent: 44.3, percentLabel: "44,3%", amount: "R$ 1.019", colorClass: "bg-brand-coral" },
    { label: "Topo de funil", percent: 43.5, percentLabel: "43,5%", amount: "R$ 1.001", colorClass: "bg-brand-accent" },
    { label: "Instagram", percent: 12.2, percentLabel: "12,2%", amount: "R$ 280", colorClass: "bg-brand-graphite" }
  ],
  campaigns: [
    {
      name: "Vendas",
      subtitle: "otimizada para pedidos no site · V4-MP-VENDAS-31/07",
      spend: "R$ 1.018,58",
      share: "44,3%",
      clicks: "2.002",
      results: "293",
      orders: "293",
      sales: "R$ 27.989",
      roas: "27,5×",
      roasStatus: "positive" as const
    },
    {
      name: "Topo de funil",
      subtitle: "visitas à página do cardápio · V4-MP-TOPO-EXCLUSÃO",
      spend: "R$ 1.001,10",
      share: "43,5%",
      clicks: "2.328",
      results: "1.727",
      orders: "0",
      sales: "R$ 0",
      roas: "0,0×",
      roasStatus: "negative" as const
    },
    {
      name: "Instagram",
      subtitle: "visitas ao perfil · V4 | TRAFEGO | IG | RECANTO",
      spend: "R$ 279,55",
      share: "12,2%",
      clicks: "650",
      results: "596",
      orders: "1",
      sales: "R$ 81",
      roas: "0,3×",
      roasStatus: "negative" as const
    }
  ]
};

export interface SalesAdRow {
  ad: string;
  spend: string;
  clicks: number;
  orders: number;
  costPerOrder: string;
  costStatus: "good" | "bad" | "neutral";
  sales: string;
  roas: string;
}

export const salesAdsData = {
  title: "Anúncios da campanha de vendas",
  subtitle:
    "Ordenados por número de pedidos. Custo por pedido em verde quando fica abaixo da média da campanha (R$ 3,48), em vermelho quando passa do dobro.",
  rows: [
    { ad: "ADS VD | CARDÁPIO", spend: "R$ 335,57", clicks: 325, orders: 105, costPerOrder: "R$ 3,20", costStatus: "good", sales: "R$ 9.237", roas: "27,5×" },
    { ad: "ad 02", spend: "R$ 169,96", clicks: 678, orders: 53, costPerOrder: "R$ 3,21", costStatus: "good", sales: "R$ 5.090", roas: "29,9×" },
    { ad: "ad 01", spend: "R$ 173,69", clicks: 636, orders: 49, costPerOrder: "R$ 3,54", costStatus: "neutral", sales: "R$ 5.294", roas: "30,5×" },
    { ad: "ADS | 100% OFF", spend: "R$ 88,24", clicks: 68, orders: 30, costPerOrder: "R$ 2,94", costStatus: "good", sales: "R$ 2.772", roas: "31,4×" },
    { ad: "ADS VD | OFERTA MEIO DA SEMANA", spend: "R$ 74,03", clicks: 50, orders: 19, costPerOrder: "R$ 3,90", costStatus: "neutral", sales: "R$ 2.078", roas: "28,1×" },
    { ad: "ad 04", spend: "R$ 59,88", clicks: 149, orders: 16, costPerOrder: "R$ 3,74", costStatus: "neutral", sales: "R$ 1.503", roas: "25,1×" },
    { ad: "ad 03", spend: "R$ 32,90", clicks: 31, orders: 11, costPerOrder: "R$ 2,99", costStatus: "good", sales: "R$ 1.208", roas: "36,7×" },
    { ad: "ADS VD | QUEIJO DERRETIDO", spend: "R$ 29,80", clicks: 33, orders: 5, costPerOrder: "R$ 5,96", costStatus: "neutral", sales: "R$ 454", roas: "15,2×" },
    { ad: "ADS | 10% OFF", spend: "R$ 23,72", clicks: 19, orders: 2, costPerOrder: "R$ 11,86", costStatus: "bad", sales: "R$ 129", roas: "5,4×" },
    { ad: "ADS | BEM-VINDO", spend: "R$ 18,59", clicks: 7, orders: 2, costPerOrder: "R$ 9,29", costStatus: "bad", sales: "R$ 161", roas: "8,7×" },
    { ad: "ADS | PEDIR DELIVERY", spend: "R$ 5,29", clicks: 4, orders: 1, costPerOrder: "R$ 5,29", costStatus: "neutral", sales: "R$ 63", roas: "11,9×" },
    { ad: "ADS | PRIMEIRA VEZ", spend: "R$ 5,04", clicks: 2, orders: 0, costPerOrder: "sem pedido", costStatus: "bad", sales: "R$ 0", roas: "0,0×" },
    { ad: "ADS | PARTICIPE DO DESAFIO", spend: "R$ 1,87", clicks: 0, orders: 0, costPerOrder: "sem pedido", costStatus: "bad", sales: "R$ 0", roas: "0,0×" }
  ] as SalesAdRow[]
};

export interface AdSetRow {
  name: string;
  campaignTag: string;
  isOctoberTheme: boolean;
  spend: string;
  results: string;
  orders: number;
  roas: string;
  roasStatus: "good" | "bad" | "none";
}

export const adSetsData = {
  title: "Públicos e temas (conjuntos de anúncios)",
  subtitle: "Dois conjuntos ainda rodam com tema de outubro: Halloween e Outubro Rosa.",
  rows: [
    { name: "aberto - 2 km", campaignTag: "Topo de funil", isOctoberTheme: false, spend: "R$ 1.001,10", results: "1.727", orders: 0, roas: "—", roasStatus: "none" },
    { name: "aberto - 2 km", campaignTag: "Vendas", isOctoberTheme: false, spend: "R$ 436,43", results: "129", orders: 129, roas: "30,0×", roasStatus: "good" },
    { name: "AMPLO | VISITA AO BALCÃO", campaignTag: "Instagram", isOctoberTheme: false, spend: "R$ 216,68", results: "426", orders: 1, roas: "0,4×", roasStatus: "bad" },
    { name: "Amplo | 2 KM", campaignTag: "Vendas", isOctoberTheme: false, spend: "R$ 202,80", results: "57", orders: 57, roas: "26,9×", roasStatus: "good" },
    { name: "Cupom de Desconto | Amplo | 2 KM", campaignTag: "Vendas", isOctoberTheme: false, spend: "R$ 116,61", results: "30", orders: 30, roas: "20,0×", roasStatus: "good" },
    { name: "Cardápio | Amplo | 2 KM", campaignTag: "Vendas", isOctoberTheme: false, spend: "R$ 115,83", results: "30", orders: 30, roas: "23,3×", roasStatus: "good" },
    { name: "Cardápio | Amplo | Halloween", campaignTag: "Vendas · tema de outubro", isOctoberTheme: true, spend: "R$ 95,40", results: "31", orders: 31, roas: "29,7×", roasStatus: "good" },
    { name: "AMPLO | OUTUBRO ROSA", campaignTag: "Instagram · tema de outubro", isOctoberTheme: true, spend: "R$ 62,87", results: "170", orders: 0, roas: "—", roasStatus: "none" },
    { name: "Cardápio | Amplo | 2 KM — Cópia", campaignTag: "Vendas", isOctoberTheme: false, spend: "R$ 51,51", results: "16", orders: 16, roas: "30,6×", roasStatus: "good" }
  ] as AdSetRow[]
};

export const ageBreakdownData = {
  title: "Custo por pedido por faixa de idade",
  subtitle:
    "Só a campanha de vendas. O pedido mais barato vem de 25-34 anos (R$ 2,82). Ao mesmo tempo, 48,3% do investimento do topo de funil foi para pessoas com 55 anos ou mais, faixa em que o pedido sai mais caro.",
  rows: [
    { age: "18-24", orders: 17, costPerOrder: "R$ 3,68", costNum: 3.68, roas: "26,9×", topSpend: "R$ 42,83", topShare: "4,3%", highlightBest: false, highlightTop: false },
    { age: "25-34", orders: 115, costPerOrder: "R$ 2,82", costNum: 2.82, roas: "32,4×", topSpend: "R$ 131,03", topShare: "13,1%", highlightBest: true, highlightTop: false },
    { age: "35-44", orders: 84, costPerOrder: "R$ 3,50", costNum: 3.50, roas: "27,8×", topSpend: "R$ 144,37", topShare: "14,4%", highlightBest: false, highlightTop: false },
    { age: "45-54", orders: 44, costPerOrder: "R$ 4,21", costNum: 4.21, roas: "24,6×", topSpend: "R$ 199,33", topShare: "19,9%", highlightBest: false, highlightTop: false },
    { age: "55-64", orders: 19, costPerOrder: "R$ 4,98", costNum: 4.98, roas: "18,7×", topSpend: "R$ 210,42", topShare: "21,0%", highlightBest: false, highlightTop: true },
    { age: "65+", orders: 12, costPerOrder: "R$ 4,77", costNum: 4.77, roas: "19,1×", topSpend: "R$ 273,12", topShare: "27,3%", highlightBest: false, highlightTop: true }
  ]
};

export const novemberAdjustments = {
  title: "O que ajustar para o resto de novembro",
  items: [
    {
      title: "Rever a idade do topo de funil",
      description:
        "O topo compra cliques baratos de quem tem 55+, mas esse público converte menos. Restringir o topo a 18–54, ou ao menos cortar 65+, libera verba para quem compra."
    },
    {
      title: "Mais verba na campanha de vendas",
      description:
        "É a única que traz pedido diretamente e o retorno está alto. Mover parte da verba do topo para cá tende a aumentar pedidos sem perder eficiência."
    },
    {
      title: "Pausar o que não vende",
      description:
        "\"Primeira vez\", \"Bem-vindo\" e \"10% OFF\" trouxeram poucos pedidos para o que gastaram. Concentrar a verba no vídeo de cardápio e nos ads 01 e 02."
    },
    {
      title: "Cuidar da frequência",
      description:
        "Com raio de 2 km, o mesmo público vê o anúncio muitas vezes (8,46 em média). Renovar criativos a cada 2–3 semanas segura o cansaço do anúncio."
    }
  ]
};

export const conversionFunnelData = {
  title: "Resultado — Funil de Conversão",
  subtitle: "Visualize e otimize cada etapa da jornada do cliente, identificando gargalos e melhorando conversões.",
  periodOct: "01/10/26 - 18/10/26",
  periodNov: "01/11/26 - 18/11/26",
  insights: [
    {
      label: "Crescimento (01 a 18/Nov vs. Out):",
      text: "Visitas dobraram (102 → 204) e vendas saltaram 150% (24 → 60 pedidos), gerando caixa direto sem taxas de 24% a 27% do iFood."
    },
    {
      label: "O que as taxas mostram:",
      text: "48% abriram itens (vitrine atrativa), 36,8% adicionaram ao carrinho (oferta validada) e 92,3% concluíram no checkout (compra sem barreiras)."
    },
    {
      label: "Motivo da melhora:",
      text: "A conversão geral subiu de 23,5% para 29,4% graças à navegação mais limpa do cardápio somada aos vídeos reais que atraem público qualificado."
    },
    {
      label: "Próximos passos:",
      text: "Recuperar carrinhos abandonados via WhatsApp para movimentar terças e quartas-feiras."
    }
  ],
  stages: [
    {
      name: "Visitas ao Cardápio",
      description: "Acessaram a tela principal do cardápio",
      octPercent: 100,
      octPercentLabel: "100%",
      octCount: 500,
      novPercent: 100,
      novPercentLabel: "100%",
      novCount: 1000,
      growth: "↑ 100%"
    },
    {
      name: "Tela do produto",
      description: "Visualizaram algum item",
      octPercent: 42.2,
      octPercentLabel: "42,2%",
      octCount: 211,
      novPercent: 48,
      novPercentLabel: "48%",
      novCount: 480,
      growth: "↑ 127%"
    },
    {
      name: "Inclusão no carrinho",
      description: "Adicionaram algum item no carrinho",
      octPercent: 31.4,
      octPercentLabel: "31,4%",
      octCount: 157,
      novPercent: 36.8,
      novPercentLabel: "36,8%",
      novCount: 368,
      growth: "↑ 134%"
    },
    {
      name: "Tela de finalização",
      description: "Entraram na tela de checkout",
      octPercent: 28.4,
      octPercentLabel: "28,4%",
      octCount: 142,
      novPercent: 31.9,
      novPercentLabel: "31,9%",
      novCount: 319,
      growth: "↑ 125%"
    },
    {
      name: "Concluídos",
      description: "Concluíram com sucesso",
      octPercent: 23.5,
      octPercentLabel: "23,5%",
      octCount: 118,
      novPercent: 29.4,
      novPercentLabel: "29,4%",
      novCount: 294,
      growth: "↑ 149%"
    }
  ]
};

export const objectivesData = {
  eyebrow: "Avanço das OKRs & Step do Projeto • R O P R E",
  title: "Objetivos",
  budget: "R$ 4.500/mês",
  horizon: "Final de Janeiro de 2027",
  macroStatement:
    "Ao final de Janeiro de 2027, aplicando o valor de R$ 4.500/mês em mídias online, acompanhar evolução e retorno dos indicadores de performance, principalmente:",
  highlights: {
    ordersTarget: "600 pedidos",
    revenueTarget: "60.000 reais"
  },
  indicators: [
    {
      code: "Meta 01",
      badge: "Execução de Verba",
      title: "100% do valor de mídia alinhado ser aplicados nas campanhas",
      target: "R$ 4.500/mês",
      current: "Parcial nov: R$ 2.299,23 (1–17 nov)"
    },
    {
      code: "Meta 02",
      badge: "Ticket Médio",
      title: "Ticket Médio em 85 a 100 reais",
      target: "R$ 85 a R$ 100",
      current: "Atual: R$ 95,48"
    },
    {
      code: "Meta 03",
      badge: "Eficiência Global",
      title: "CPV da conta, de 7 a 8 reais, (máximo ser 10% do Ticket Médio)",
      target: "R$ 7,00 a R$ 8,00",
      current: "Atual: R$ 7,82"
    },
    {
      code: "Meta 04",
      badge: "Campanha de Vendas",
      title: "CPV da campanha de vendas de 3,50 a 5,50",
      target: "R$ 3,50 a R$ 5,50",
      current: "Média atual da campanha: R$ 3,48"
    },
    {
      code: "Meta 05",
      badge: "Demanda",
      title: "Volume de pedidos: 600",
      target: "600 pedidos",
      current: "Parcial nov: 294 pedidos"
    },
    {
      code: "Meta 06",
      badge: "Faturamento",
      title: "Faturamento direto de campanha projeto em 60.000 reais",
      target: "R$ 60.000,00",
      current: "Parcial nov: R$ 28.070"
    }
  ]
};

export const pendingRisksData = {
  eyebrow: "Premissas e Riscos • R O P R E",
  title: "Premissas, Riscos e Pendências",
  subtitle: "Pontos de alinhamento estratégico e operacional para garantir previsibilidade de margem e conversão.",
  items: [
    {
      id: 1,
      tag: "Pendência 01",
      title: "Margem média do delivery, é a mesma salão? Por conta do Ticket Médio ser diferente…",
      detail: "Alinhamento necessário sobre margem unitária entre canais para calibrar metas de CPV e escala."
    },
    {
      id: 2,
      tag: "Pendência 02",
      title: "Alinhamento sobre troca de plataforma do cardápio",
      detail: "Definição e cronograma técnico para transição da plataforma de cardápio digital."
    },
    {
      id: 3,
      tag: "Pendência 03",
      title: "O cardápio mudou o layout, sentiu diferença?",
      detail: "Validação qualitativa junto à operação do impacto percebido após a melhoria de navegação do cardápio."
    }
  ]
};

export const deliverablesData = {
  eyebrow: "Realizadas & Previstas • R O P R E",
  title: "Entregas",
  columns: {
    what: { label: "O QUE", sub: "Tarefa (otimização, envio, qualquer demanda)" },
    who: { label: "QUEM", sub: "Responsável (Cliente, V4, Account, GT...)" },
    when: { label: "QUANDO", sub: "Prazo (17/03/2026)" }
  },
  rows: [
    {
      what: "Ajuste de meta v2 e aumento de orçamento",
      who: "V4 Company & Recanto da Pizza",
      when: "05/11/2026"
    },
    {
      what: "Elaboração de DRE e projeção das campanhas",
      who: "V4 Company & Recanto da Pizza",
      when: "12/11/2026"
    },
    {
      what: "Alinhamento e troca do cardápio digital",
      who: "V4 Company & Ricardo Mikami",
      when: "20/11/2026"
    },
    {
      what: "Veiculação dos novos vídeos",
      who: "Emanuelle Sena",
      when: "20/11/2026"
    },
    {
      what: "Possível visita presencial no Recanto da Pizza",
      who: "V4 Company & Ricardo Mikami",
      when: "25/11/2026"
    }
  ]
};

export const closingQuote = {
  quote: "Obrigado!",
  subtext: "Check-in Executivo 19/11/2026 • Recanto da Pizza & V4 Company"
};
