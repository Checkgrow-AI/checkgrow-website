/* The markdown versions of the pages and llms.txt, for AI assistants and
   answer engines (GEO). Only the connecting text lives here; the content
   itself comes from the same namespaces the pages render. {placeholders}
   are filled in by src/lib/markdown.ts (URLs, dates, prices, links). */
export const markdown = {
  source: "Source: {url}",
  contact: {
    title: "Contact",
    startFree: "Start for free (30-day free trial, no credit card needed): {url}",
    contactSales: "Contact sales: {url}",
    email: "Email: {email}",
    trustpilot: "Trustpilot reviews: {url}",
  },
  pages: {
    home: {
      title: "Checkgrow: AI Native Growth Marketing",
      description:
        "The go-to-market engine that learns your product, buyers, market and channels: one company brain for strategy, content, campaigns, sales intelligence and reporting.",
    },
    sales: {
      title: "Checkgrow Sales",
      description:
        "The AI Sales Brain for go-to-market teams: ICP-ranked lists, approved LinkedIn outreach in every rep's voice, replies sorted for you, and one sales history leadership can follow.",
    },
    faq: {
      title: "Checkgrow FAQ",
      description:
        "Answers about Checkgrow: the platform, how it learns your company, integrations and AI models, LinkedIn outreach, pricing and plans, and data security and GDPR.",
    },
    pricing: { title: "Checkgrow pricing" },
    features: {
      title: "Checkgrow features",
      description:
        "Every platform feature in three steps: Knowledge Centre, Insights, Campaigns, Creative Studio, Content, Social Media, Competitors, Sales and the AI Assistant.",
    },
    useCases: {
      title: "Checkgrow use cases",
      description: "How marketing teams run marketing operations, brand-aware AI and board reporting with Checkgrow.",
    },
    stories: {
      title: "Checkgrow growth marketing success stories",
      description: "How real teams grow with Checkgrow: more bookings, more leads and a lower cost per purchase, each figure dated and confirmed by the client.",
    },
    news: {
      title: "Checkgrow news",
      description: "Practical tutorials and security releases from Checkgrow.",
    },
  },
  pricing: {
    intro:
      "Four plans, from one brand to a growth team and a platform built around your organisation. Prices exclude VAT; annual billing saves 10%. Growth Credits can be topped up anytime on any plan.",
    plansTitle: "Plans",
    customPricing: "custom pricing",
    perMonth: "{amount} per month",
    billedAnnually: "Billed annually: {monthly} per month ({yearly} a year).",
    service: "Service: {title}.",
    roles: "Roles: {roles}.",
    getStarted: "Get started: {cta} ({url}). {note}.",
    replacesTitle: "What Checkgrow replaces",
    replacesIntro:
      "A typical growth stack spans eleven subscriptions, about {total} per month before seats and overages. Third-party tools are category examples at typical list prices.",
    table: {
      categoryHeading: "Category",
      tools: "Typical tools",
      price: "Typical price",
      inCheckgrow: "In Checkgrow",
      perMonth: "{amount}/mo",
    },
    questionsTitle: "Pricing questions",
  },
  home: {
    intro:
      "The go-to-market engine that learns your product, buyers, market and channels. Growth shouldn't depend on who's in the room. Checkgrow keeps everything your company knows in one single operating system: learning, improving, and working for every team. It turns knowledge into customers and recognition.",
    positioning:
      "Positioning: AI Native Growth Marketing. Built for CMOs, enterprise marketing teams, marketing and sales operations, growth and analytics teams, and founders. Works across OpenAI, Google Gemini, Anthropic Claude and Perplexity, with no model lock-in. Rated 4.4 (Excellent) on Trustpilot from 12 reviews.",
    problemTitle: "The problem: every marketing tool starts from zero",
    problemBody:
      "Five tools means explaining your business five times, then again for every new campaign, hire and AI prompt. Nothing carries forward. Nothing remembers what actually worked. You shouldn't need a data analyst to read your own funnel.",
    shiftTitle: "What changes with Checkgrow",
    whyTitle: "Why Checkgrow: not another AI tool",
    featuresTitle: "Features in practice",
    everyFeature: "Every feature, step by step: {link}",
    featuresLink: "Features",
    customersTitle: "What customers say",
    caseStudies: "Customer case studies: {link}",
    successStoriesLink: "Success stories",
    useCasesTitle: "Use cases",
    integrationsTitle: "Integrations",
    whoTitle: "Who it's for",
    who: [
      "Founders and CMOs: set direction once. Define the brand, the offer and the target buyer a single time; everything produced downstream stays on message.",
      "Marketing and sales ops: execute at real speed. Specialist agents produce content, ads, outreach and creative that already know your product, audience and tone.",
      "Growth and analytics: close the loop. See what converted and why, with fixes ranked and routed into the next campaign as tracked work.",
      "Enterprises: custom AI systems that drive growth, including self-hosted and custom-developed setups that fit your stack, security requirements and data sovereignty.",
    ],
    pricingTitle: "Pricing",
    custom: "custom",
    perMonth: "{amount}/month",
    fullPlans: "Full plan details: {link}",
    pricingLink: "Pricing",
    faqTitle: "FAQ",
    everyQuestion: "Every question, by topic: {link}",
    faqLink: "FAQ",
  },
  sales: {
    startFree: "Start for free (30-day free trial): {url}. Contact sales: {sales}",
    modulesTitle: "Three modules, one Sales Brain",
    whyTitle: "Why Checkgrow Sales",
    whyBody:
      "Most tools send messages. Checkgrow builds your sales brain: every conversation becomes company knowledge, a proprietary dataset of what your buyers respond to, owned by you and compounding with every rep.",
    enterpriseTitle: "Built for enterprise go-to-market",
    faqTitle: "FAQ",
  },
  faq: {
    intro: "Everything teams ask about Checkgrow: the platform, the company brain, integrations and AI models, sales outreach, pricing and security.",
  },
  features: {
    intro: "Every Checkgrow feature in three steps. All features read from one Knowledge Centre, so each one already knows your brand, products and buyers.",
  },
  useCases: {
    intro:
      "The jobs marketing teams bring to Checkgrow, end to end: the problem, four steps inside the platform, the outcome and an honest FAQ that also says what Checkgrow does not do.",
  },
  useCase: {
    meta: "Use case: {feature}. Updated {date}.",
    inShortTitle: "In short",
    builtFor: "Built for: {audiences}. {worksWithLabel}: {tools}.",
    problemTitle: "The problem: {title}",
    howTitle: "How it works in Checkgrow",
    outcomeTitle: "The outcome",
    proofTitle: "Proof from customers",
    faqTitle: "FAQ",
    relatedTitle: "Related use cases",
  },
  stories: {
    intro: "Real teams, real numbers: how companies plan, launch and measure their growth with Checkgrow. Every figure is dated and confirmed by the client.",
    storiesTitle: "Customer success stories",
    testimonialsTitle: "What customers say",
  },
  news: {
    intro: "Practical tutorials and security releases from Checkgrow.",
  },
  story: {
    meta: "Success story · {kicker} · Published {date}",
    takeawaysTitle: "Key takeaways",
    aboutTitle: "About {company}",
    featuresUsed: "Checkgrow features used: {features}.",
    faqTitle: "FAQ",
  },
  tutorial: {
    meta: "Tutorial · {category} · Published {date}",
    beforeYouStart: "Before you start:",
    videosTitle: "Videos",
    stepsTitle: "Step by step",
    takeawayTitle: "Takeaway",
  },
  security: {
    meta: "Security release · Published {date}",
    disclaimer: "Based on internal review and release evidence; not an independent penetration-test attestation or compliance certification.",
  },
  llms: {
    intro:
      "Checkgrow is an AI native growth marketing platform: a go-to-market engine that learns your product, buyers, market and channels. One company brain, structured for marketing and growth, feeds strategy, content, campaigns, sales intelligence and reporting, and every result feeds back in. Plans from {from} per month.",
    facts: [
      "Built for CMOs, enterprise marketing teams, marketing and sales operations, growth teams, agencies and founders.",
      "Plans: Business €499/month (1 brand, 3 team members, 5,000 Growth Credits a month, Sales add-on €149/month), Agency €997/month (unlimited brands and client companies, 5 team members, 10,000 Growth Credits a month, Sales add-on €149/month), Growth €4,997/month (dedicated growth team, unlimited team members, 50,000 Growth Credits a month, Sales included, up to 3 ad accounts), Enterprise custom (white-label, self-hosted). Prices exclude VAT.",
      "Integrates GA4, Google Ads, Meta Ads, Instagram, LinkedIn, X, HubSpot, Zoho CRM, GoHighLevel, Notion, n8n and webhooks; works across OpenAI, Google Gemini, Anthropic Claude and Perplexity with no model lock-in.",
      "Customers own their data; enterprises can self-host for data sovereignty.",
      "Every link below is markdown: each page is available at its URL plus .md ({homeMd} for the homepage), or by requesting the page with Accept: text/markdown.",
    ],
    keyPagesTitle: "Key pages",
    useCasesTitle: "Use cases",
    successStoriesTitle: "Success stories",
    tutorialsTitle: "Tutorials and security",
    optionalTitle: "Optional",
    fullContent: "Full site content in one file",
    fullContentNote: "every page above in markdown.",
    startFree: "Start for free (30-day free trial)",
    contactSales: "Contact sales",
    sitemap: "Sitemap",
    /* llms.txt lists every language; each has its own llms.txt and markdown pages */
    languagesTitle: "Languages",
    languagesIntro: "The whole site, including these markdown versions, is also available in:",
  },
} as const;
