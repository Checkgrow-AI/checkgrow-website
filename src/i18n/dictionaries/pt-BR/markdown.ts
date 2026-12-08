import type { Localized } from "../../types";
import type { markdown as source } from "../en/markdown";

export const markdown: Localized<typeof source> = {
  source: "Fonte: {url}",
  contact: {
    title: "Contato",
    startFree: "Comece grátis (30 dias grátis, sem cartão de crédito): {url}",
    contactSales: "Falar com vendas: {url}",
    email: "E-mail: {email}",
    trustpilot: "Avaliações no Trustpilot: {url}",
  },
  pages: {
    home: {
      title: "Checkgrow: growth marketing nativo em IA",
      description:
        "O motor de go-to-market que aprende seu produto, seus compradores, seu mercado e seus canais: um só cérebro da empresa para estratégia, conteúdo, campanhas, inteligência de vendas e relatórios.",
    },
    sales: {
      title: "Checkgrow Sales",
      description:
        "O Sales Brain com IA para equipes de go-to-market: listas ranqueadas por ICP, prospecção aprovada no LinkedIn no tom de cada vendedor, respostas organizadas para você e um só histórico de vendas que a liderança pode acompanhar.",
    },
    faq: {
      title: "FAQ da Checkgrow",
      description:
        "Respostas sobre a Checkgrow: a plataforma, como ela aprende sobre a sua empresa, integrações e modelos de IA, prospecção no LinkedIn, preços e planos, segurança de dados e GDPR.",
    },
    pricing: { title: "Preços da Checkgrow" },
    features: {
      title: "Funcionalidades da Checkgrow",
      description:
        "Todas as funcionalidades da plataforma em três passos: Centro de conhecimento, Insights, Campanhas, Creative Studio, Conteúdo, Redes sociais, Concorrentes, Vendas e o Assistente de IA.",
    },
    useCases: {
      title: "Casos de uso da Checkgrow",
      description: "Como equipes de marketing conduzem as operações de marketing, usam uma IA que conhece a marca e reportam ao conselho com a Checkgrow.",
    },
    stories: {
      title: "Casos de sucesso em growth marketing da Checkgrow",
      description: "Como equipes reais crescem com a Checkgrow: mais reservas, mais leads e um custo por compra menor, cada número datado e confirmado pelo cliente.",
    },
    news: {
      title: "Novidades da Checkgrow",
      description: "Tutoriais práticos e atualizações de segurança da Checkgrow.",
    },
  },
  pricing: {
    intro:
      "Quatro planos, de uma única marca a um time de growth e uma plataforma construída em torno da sua organização. Preços sem IVA; no plano anual você economiza 10%. Os Growth Credits podem ser recarregados quando você quiser, em qualquer plano.",
    plansTitle: "Planos",
    customPricing: "preço sob consulta",
    perMonth: "{amount} por mês",
    billedAnnually: "Cobrança anual: {monthly} por mês ({yearly} por ano).",
    service: "Atendimento: {title}.",
    roles: "Funções: {roles}.",
    getStarted: "Para começar: {cta} ({url}). {note}.",
    replacesTitle: "O que a Checkgrow substitui",
    replacesIntro:
      "Um stack de growth típico soma onze assinaturas, cerca de {total} por mês antes de usuários adicionais e excedentes. As ferramentas de terceiros são exemplos de cada categoria, com preços de tabela típicos.",
    table: {
      categoryHeading: "Categoria",
      tools: "Ferramentas típicas",
      price: "Preço típico",
      inCheckgrow: "Na Checkgrow",
      perMonth: "{amount}/mês",
    },
    questionsTitle: "Perguntas sobre preços",
  },
  home: {
    intro:
      "O motor de go-to-market que aprende seu produto, seus compradores, seu mercado e seus canais. Crescer não pode depender de quem está na sala. A Checkgrow reúne tudo o que sua empresa sabe em um único sistema operacional, que aprende, melhora e trabalha para cada equipe. Ela transforma conhecimento em clientes e reconhecimento.",
    positioning:
      "Posicionamento: growth marketing nativo em IA. Feito para CMOs, equipes de marketing enterprise, operações de marketing e vendas, equipes de growth e analytics, e founders. Funciona com OpenAI, Google Gemini, Anthropic Claude e Perplexity, sem ficar preso a um modelo. Nota 4,4 (Excelente) no Trustpilot, com 12 avaliações.",
    problemTitle: "O problema: toda ferramenta de marketing começa do zero",
    problemBody:
      "Com cinco ferramentas, você explica o seu negócio cinco vezes, e de novo a cada campanha, contratação e prompt de IA. Nada é reaproveitado. Nada lembra o que realmente funcionou. Você não deveria precisar de um analista de dados para ler o seu próprio funil.",
    shiftTitle: "O que muda com a Checkgrow",
    whyTitle: "Por que a Checkgrow: não é mais uma ferramenta de IA",
    featuresTitle: "Funcionalidades na prática",
    everyFeature: "Cada funcionalidade, passo a passo: {link}",
    featuresLink: "Funcionalidades",
    customersTitle: "O que dizem os clientes",
    caseStudies: "Casos de clientes: {link}",
    successStoriesLink: "Casos de sucesso",
    useCasesTitle: "Casos de uso",
    integrationsTitle: "Integrações",
    whoTitle: "Para quem é",
    who: [
      "Founders e CMOs: defina a direção uma vez. Defina a marca, a oferta e o comprador ideal uma única vez; tudo o que é produzido depois mantém a mensagem.",
      "Operações de marketing e vendas: execute na velocidade real. Agentes especializados produzem conteúdo, anúncios, prospecção e criativos que já conhecem seu produto, seu público e seu tom.",
      "Growth e analytics: feche o ciclo. Veja o que converteu e por quê, com correções priorizadas e enviadas para a próxima campanha como trabalho rastreado.",
      "Grandes empresas: sistemas de IA sob medida que impulsionam o crescimento, incluindo implantações self-hosted e desenvolvidas sob medida para o seu stack, os seus requisitos de segurança e a sua soberania de dados.",
    ],
    pricingTitle: "Preços",
    custom: "sob consulta",
    perMonth: "{amount}/mês",
    fullPlans: "Todos os detalhes dos planos: {link}",
    pricingLink: "Preços",
    faqTitle: "FAQ",
    everyQuestion: "Todas as perguntas, por tema: {link}",
    faqLink: "FAQ",
  },
  sales: {
    startFree: "Comece grátis (30 dias grátis): {url}. Falar com vendas: {sales}",
    modulesTitle: "Três módulos, um só Sales Brain",
    whyTitle: "Por que a Checkgrow Sales",
    whyBody:
      "A maioria das ferramentas envia mensagens. A Checkgrow constrói o seu Sales Brain: cada conversa vira conhecimento da empresa, uma base de dados proprietária sobre o que gera resposta dos seus compradores, que pertence a você e se acumula com cada vendedor.",
    enterpriseTitle: "Feito para go-to-market enterprise",
    faqTitle: "FAQ",
  },
  faq: {
    intro: "Tudo o que as equipes perguntam sobre a Checkgrow: a plataforma, o cérebro da empresa, integrações e modelos de IA, prospecção de vendas, preços e segurança.",
  },
  features: {
    intro: "Cada funcionalidade da Checkgrow em três passos. Todas partem do mesmo Centro de conhecimento, então cada uma já conhece sua marca, seus produtos e seus compradores.",
  },
  useCases: {
    intro:
      "As tarefas que equipes de marketing trazem para a Checkgrow, de ponta a ponta: o problema, quatro passos dentro da plataforma, o resultado e um FAQ honesto que também diz o que a Checkgrow não faz.",
  },
  useCase: {
    meta: "Caso de uso: {feature}. Atualizado em {date}.",
    inShortTitle: "Em resumo",
    builtFor: "Feito para: {audiences}. {worksWithLabel}: {tools}.",
    problemTitle: "O problema: {title}",
    howTitle: "Como funciona na Checkgrow",
    outcomeTitle: "O resultado",
    proofTitle: "Resultados de clientes",
    faqTitle: "FAQ",
    relatedTitle: "Casos de uso relacionados",
  },
  stories: {
    intro: "Equipes reais, números reais: como empresas planejam, lançam e medem o seu crescimento com a Checkgrow. Cada número é datado e confirmado pelo cliente.",
    storiesTitle: "Casos de sucesso de clientes",
    testimonialsTitle: "O que dizem os clientes",
  },
  news: {
    intro: "Tutoriais práticos e atualizações de segurança da Checkgrow.",
  },
  story: {
    meta: "Caso de sucesso · {kicker} · Publicado em {date}",
    takeawaysTitle: "Principais aprendizados",
    aboutTitle: "Sobre {company}",
    featuresUsed: "Funcionalidades da Checkgrow usadas: {features}.",
    faqTitle: "FAQ",
  },
  tutorial: {
    meta: "Tutorial · {category} · Publicado em {date}",
    beforeYouStart: "Antes de começar:",
    videosTitle: "Vídeos",
    stepsTitle: "Passo a passo",
    takeawayTitle: "Principal aprendizado",
  },
  security: {
    meta: "Atualização de segurança · Publicada em {date}",
    disclaimer: "Baseada em revisão interna e em evidências das versões publicadas; não é um atestado independente de teste de intrusão nem uma certificação de conformidade.",
  },
  llms: {
    intro:
      "A Checkgrow é uma plataforma de growth marketing nativa em IA: um motor de go-to-market que aprende seu produto, seus compradores, seu mercado e seus canais. Um só cérebro da empresa, estruturado para marketing e growth, alimenta estratégia, conteúdo, campanhas, inteligência de vendas e relatórios, e cada resultado volta para ele. Planos a partir de {from} por mês.",
    facts: [
      "Feita para CMOs, equipes de marketing enterprise, operações de marketing e vendas, equipes de growth, agências e founders.",
      "Planos: Business € 499/mês (1 marca, 3 membros da equipe, 5.000 Growth Credits por mês, add-on de Vendas por € 149/mês), Agency € 997/mês (marcas e empresas clientes ilimitadas, 5 membros da equipe, 10.000 Growth Credits por mês, add-on de Vendas por € 149/mês), Growth € 4.997/mês (time de growth dedicado, membros ilimitados, 50.000 Growth Credits por mês, suíte de Vendas incluída, até 3 contas de anúncios), Enterprise sob consulta (white-label, self-hosted). Preços sem IVA.",
      "Integra GA4, Google Ads, Meta Ads, Instagram, LinkedIn, X, HubSpot, Zoho CRM, GoHighLevel, Notion, n8n e webhooks; funciona com OpenAI, Google Gemini, Anthropic Claude e Perplexity, sem ficar preso a um modelo.",
      "Os dados pertencem aos clientes; grandes empresas podem hospedar a plataforma por conta própria para garantir a soberania de dados.",
      "Todos os links abaixo levam a versões em markdown: cada página está disponível na sua URL com .md no final ({homeMd} para a página inicial) ou ao solicitar a página com Accept: text/markdown.",
    ],
    keyPagesTitle: "Páginas principais",
    useCasesTitle: "Casos de uso",
    successStoriesTitle: "Casos de sucesso",
    tutorialsTitle: "Tutoriais e segurança",
    optionalTitle: "Optional",
    fullContent: "Todo o conteúdo do site em um só arquivo",
    fullContentNote: "todas as páginas acima em markdown.",
    startFree: "Comece grátis (30 dias grátis)",
    contactSales: "Falar com vendas",
    sitemap: "Mapa do site",
    /* llms.txt lists every language; each has its own llms.txt and markdown pages */
    languagesTitle: "Idiomas",
    languagesIntro: "O site inteiro, incluindo estas versões em markdown, também está disponível em:",
  },
};
