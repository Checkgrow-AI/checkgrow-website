/* home copy (English source): every homepage section, top to bottom.
   Some sections also appear elsewhere: the Trustpilot strip on
   /book-a-demo, the logo marquee on /pricing and /sales, the final call to
   action on /pricing and the real stories on /demo-confirmation. Lists
   keep the order and length of the structures in src/lib and the
   components. See docs/i18n.md. */
export const home = {
  hero: {
    label: "AI Native Growth Marketing",
    /* the hero heading (replaces the rotating title) */
    heading: "Infrastructure that turns operations into revenue",
    /* the rotating word sits between `before` and `after` */
    title: { before: "The go-to-market engine that learns your", after: "." },
    rotatingWords: ["product", "buyers", "market", "channels"],
    body: "Growth shouldn't depend on who's in the room. Checkgrow keeps everything your company knows in one single operating system: learning, improving, and working for every team. It turns knowledge into customers and recognition.",
    chat: {
      label: "AI Assistant",
      model: "Model:",
      modelAlt: "{name} model in the Checkgrow AI marketing assistant",
      prompts: [
        "Which Meta ads are converting the best?",
        "How many leads did we get this month?",
        "How many signups did we have this month?",
        "Tell me more about my competitors' ads.",
        "Let's comment on a few LinkedIn posts.",
        "What are the latest trends for us this week?",
      ],
      /* the assistant's reasoning under each prompt, same order */
      reasoning: [
        "Comparing your Meta Ads results…",
        "Reading analytics data…",
        "Checking sign-up events…",
        "Scanning your competitors' ad library…",
        "Finding relevant LinkedIn posts…",
        "Reading this week's market trends…",
      ],
    },
    /* the two phrases in the light space after the hero */
    welcome: {
      title: "Welcome to Checkgrow",
      line: "AI that knows your product, brand and market before you type a word.",
    },
    onboarding: {
      title: "Start onboarding your brand.",
      /* typed into the field as the visitor scrolls */
      website: "yourwebsite.com",
    },
    knowledge: {
      title: "Build your context",
      /* same order as the bullet layout in HeroV2; each `marks` phrase must
         appear verbatim in its `tip` (it is typed in bold) */
      nodes: [
        {
          label: "Brand",
          tip: "Get instant access to your brand design system and keep full context for your AI generations.",
          marks: ["full context"],
        },
        {
          label: "ICP",
          tip: "Know exactly who buys and why. Your ideal customer profiles feed every campaign and message.",
          marks: ["ideal customer profiles"],
        },
        {
          label: "Use Cases",
          tip: "Map every use case your product solves so the AI sells the right one to the right buyer.",
          marks: ["right buyer"],
        },
        {
          label: "Products",
          tip: "Store your products once and keep every AI output accurate about what you sell.",
          marks: ["AI output accurate"],
        },
        {
          label: "Competitors",
          tip: "Track your competitors' ads and positioning with live AI gap analysis.",
          marks: ["competitors' ads"],
        },
        {
          label: "Social Media",
          tip: "Find the conversations that matter and publish on-brand content across every channel.",
          marks: ["Find the conversations"],
        },
        {
          label: "Tracking",
          tip: "Have all your funnel events tracked and AI reporting within a click.",
          marks: ["funnel events"],
        },
        {
          label: "Campaigns",
          tip: "Generate Meta, Google and LinkedIn campaign strategies and link them with your paid channels.",
          marks: ["Meta", "Google", "LinkedIn"],
        },
      ],
    },
    platform: {
      /* the first word is the centre of the constellation */
      words: ["Marketing", "Operations", "Sales", "Research", "Report"],
      details: ["Campaigns", "Social Media", "Website", "Leads", "Competitors", "Conversions", "AI Agents", "Insights"],
    },
    team: {
      title: "One learning brain, one team, compounding growth.",
      /* portrait alt texts, in the order of the portraits */
      portraits: [
        "Founder",
        "Fabian, analytics",
        "CFO",
        "Sofia, campaign manager",
        "Founder",
        "Roberta, go-to-market",
        "CPO",
        "Mikai, marketing manager",
        "CEO",
        "Thomas",
      ],
    },
    scroll: "Scroll",
  },
  trustpilot: {
    label: "Checkgrow is rated 4.4 out of 5, Excellent, from 12 reviews on Trustpilot",
    score: "4.4",
    rating: "Excellent",
    reviews: "12 reviews",
  },
  logos: {
    title: "Companies growing their marketing with Checkgrow",
    label: "Logos of companies using Checkgrow: Witrina, Qubinets, WESPA, Minka, Woodoz, Barner, Drooms, Engasco and Optika Anda",
    logoAlt: "{name} logo, a Checkgrow growth marketing customer",
  },
  credibility: {
    /* before <strong>strong</strong>after */
    before: "Built from",
    strong: "15 years of hands-on marketing",
    after: ": an agency before it was a platform, shaped by real problems, not theory.",
    worksAcross: "Works across",
    modelAlt: "{name} logo, supported by Checkgrow AI marketing tools",
    noLockIns: "no lock-ins",
  },
  platformFilm: {
    /* the heading over the film (light panel) */
    title: "Not just AI agents. A full AI operating system for your company.",
    body: "Strategy, content, campaigns, sales and reporting, run from one system that knows your business.",
    chaptersLabel: "Film chapters",
    /* same order as the chapter timestamps in PlatformFilm */
    chapters: ["Knowledge", "Marketing", "Insights", "Sales", "AI Chat"],
    videoLabel: "Checkgrow platform tour",
    tapForSound: "Tap for sound",
    restart: "Restart the platform film",
    mute: "Mute the platform film",
    unmute: "Unmute the platform film",
  },
  problem: {
    label: "The problem",
    title: "Every marketing tool starts from zero.",
    body: "Five tools means explaining your business five times, then again for every new campaign, hire and AI prompt. Nothing carries forward. Nothing remembers what actually worked. You shouldn't need a data analyst to read your own funnel.",
    hint: "Tap a tool to see what really goes wrong inside it.",
    close: "Close {name}",
    /* keyed by the tool ids in src/lib/problemCards.ts */
    tools: {
      content: {
        name: "Content tool",
        state: "No brand context",
        bullets: ["Copy that doesn't sound like you", "Blind to products and personas", "Calendar guesswork, no research", "Every draft starts from blank"],
      },
      analytics: {
        name: "Analytics",
        state: "Data nobody reads",
        bullets: ["Dashboards without decisions", "Events never mapped to a funnel", "Paid, organic and site data split", "Nothing says what to do next"],
      },
      ads: {
        name: "Ad platform",
        state: "No audience context",
        bullets: ["Channels pulling in different directions", "Boosting posts instead of strategy", "No ICP, no strategic audience", "Creatives guessed, never benchmarked"],
      },
      chatbot: {
        name: "AI chatbot",
        state: "Re-brief every time",
        bullets: ["Different LLMs, no single source of truth", "Random PDF uploads, repeated chats", "Context re-typed every session", "No automations, no prompt craft"],
      },
      rivals: {
        name: "Competitor sheet",
        state: "Stale by Monday",
        bullets: ["Research done once, then forgotten", "No live view of rivals' ads", "Insights never reach campaigns", "Gut feel instead of signals"],
      },
    },
  },
  /* the platform's verticals (VerticalsGrid), keyed by id */
  verticals: {
    body: "Every part of your growth operation in one platform, all reading from the same company brain.",
    items: {
      integrations: { title: "Integrations", description: "Connect every channel and tool once, or plug Checkgrow into your own stack with the Checkgrow MCP." },
      projects: { title: "Project management", description: "Run cross-team tasks between people and AI agents in one place." },
      calendar: { title: "Calendar", description: "Every automated post, campaign and launch on one shared calendar." },
      campaigns: { title: "Campaigns", description: "Manage Meta, Google Ads and LinkedIn advertising with AI." },
      social: { title: "Social media", description: "Automate posting, replies and comments, always on brand." },
      content: { title: "Content", description: "Don't ask AI to write from scratch: get trend-led articles ready to publish." },
      website: { title: "Website", description: "Live GEO, SEO and conversion feedback on your site." },
      sales: { title: "Sales", description: "Let AI find your target accounts and score them." },
      outreach: { title: "Sales outreach", description: "An AI sales brain that runs LinkedIn and email outreach in your voice." },
      competitors: { title: "Competitors", description: "Live monitoring of competitor changes, active ads and launches." },
      insights: { title: "Insights", description: "All your data and KPIs in one place, already analysed." },
      chat: { title: "AI chat", description: "Chat with Claude, GPT, Gemini, Perplexity or Qwen, with your company's context." },
    },
  },
  shift: {
    label: "The shift",
    /* two lines, with a line break between them */
    title: { first: "One connected system.", second: "More room to grow." },
    imageAlt: "A person facing connected landscapes that converge into one answer, illustrating shared marketing intelligence.",
    /* keyed by the benefit ids in src/lib/shiftStory.ts */
    benefits: {
      capacity: {
        title: "Automated research. Clearer decisions.",
        description: "Research, briefs and reports, grounded in your brand. Less searching. More informed action.",
        stat: "8–25 hrs",
        label: "Recover capacity",
        body: "of team time per month designed to come back from searching, briefing and reporting.",
      },
      spend: {
        title: "Smarter campaigns. Connected channels.",
        description: "Bring audience signals, budgets and tracking together across your tools and MCP integrations.",
        stat: "3–10%",
        label: "Protect spend",
        body: "of addressable media budget designed to be protected from weak targeting and broken tracking.",
      },
      throughput: {
        title: "Centralised marketing intelligence.",
        description: "One source for your brand, audiences and approved knowledge. A stronger start for every campaign.",
        stat: "40–70%",
        label: "Increase throughput",
        body: "faster first drafts across multi-channel campaigns, with human approval retained.",
      },
      memory: {
        title: "Memory that speaks your data.",
        description: "Turn approved work and performance into shared knowledge. Let your next move build on what worked.",
        stat: "Every result",
        label: "Compound intelligence",
        body: "feeds the next decision. Approved strategies, assets and learnings keep improving the context.",
      },
    },
  },
  difference: {
    label: "Why Checkgrow",
    title: "Not another AI tool. A growth brain your team learns with.",
    body: "Generic AI and single-purpose tools start from zero and stay outside your business. Checkgrow is different in three ways that matter.",
    /* keyed by the ids in src/lib/differentiators.ts */
    items: {
      "growth-brain": {
        label: "Company brain for growth",
        title: "A brain built for marketing and growth, not a pile of files and prompts.",
        body: "Your brand, products, audiences and results live in one central database, not in files and scattered prompts. No model is trained on your data: Checkgrow keeps your knowledge in one place and gives it to whichever model fits the task.",
      },
      learning: {
        label: "Human connection",
        title: "Your team gets better at marketing by using it.",
        body: "Checkgrow works on your own data and explains why a number moved, not just that it did. Your people stay in the loop and grow with the system.",
      },
      "self-host": {
        label: "Self-hosted and sovereign",
        title: "Run it on your own infrastructure. Keep your data sovereign.",
        body: "Host Checkgrow inside your own security perimeter, under your own data rules. Your knowledge stays ready for any AI model, with no vendor lock-in.",
      },
    },
    /* the badge on the self-hosted card, beside the EU flag */
    sovereigntyBadge: "AI Sovereignty",
    compare: "Compare Checkgrow with the typical growth stack",
  },
  caseStudies: {
    label: "Real stories",
    title: "100+ marketing experts already grow with Checkgrow.",
    body: "Founders, CMOs and operators who ran their growth through Checkgrow, in their own words.",
    readStories: "Read the success stories",
    /* portrait alt when a testimonial has no attribution line */
    roleAt: "{role} at {company}",
    showStory: "Show {person}'s story",
    demo: {
      title: "Demos don't lie.",
      body: "Watch Checkgrow run a real go-to-market end to end: 2 minutes 41 seconds, one take, no cuts.",
      watch: "Watch our demo review",
      hide: "Hide the demo",
      badge: "2:41 · real demo, no cuts",
      question: "Struggling with your marketing and still questioning?",
    },
  },
  integrations: {
    label: "Integrations",
    title: "Plugs into the channels you already run.",
    body: "Connect analytics, paid and social once. Every module reads the same live data, and what you learn flows back into the next campaign.",
    logoAlt: "{name} logo",
    /* what each integration brings, keyed by the ids in Integrations.tsx */
    /* screen-reader note on links that open in a new tab */
    newTab: "(opens in a new tab)",
    roles: {
      mcp: "Connect Claude, ChatGPT and other AI apps to Checkgrow",
      "google-analytics": "GA4 events, sessions and funnel data",
      "google-ads": "Paid spend and performance in one report",
      "meta-ads": "Campaigns plus the Meta ad library",
      linkedin: "Conversations, ad activity and outreach",
      instagram: "Creator and profile tracking",
      n8n: "Automations triggered from tasks",
      tiktok: "Trends, creators and ad activity",
      notion: "Pages and docs feed the knowledge base",
      slack: "Updates and approvals where the team talks",
      supabase: "Product and customer data, queried live",
      webhook: "Push leads and events to any system",
      x: "Schedule posts on X from Calendar",
      hubspot: "Two-way lead sync with HubSpot contacts",
      leadconnector: "Two-way lead sync with HighLevel contacts",
    },
    research: "Plus a research layer across Google News, Perplexity and Gemini, and your choice of OpenAI, Gemini or Claude for every AI job.",
  },
  roles: {
    label: "Who it's for",
    title: "Each team gets its own reason to stay in one system.",
    /* keyed by the role ids in Roles.tsx */
    items: {
      founders: {
        who: "Founders & CMOs",
        title: "Set direction once",
        body: "Define the brand, the offer and the target buyer a single time. Everything produced downstream stays on message, without you in the loop.",
        win: "No more re-briefing",
      },
      ops: {
        who: "Marketing & sales ops",
        title: "Execute at real speed",
        body: "Specialist agents produce content, ads, outreach and creative that already know your product, audience and tone.",
        win: "Weeks to minutes",
      },
      growth: {
        who: "Growth & analytics",
        title: "Close the loop",
        body: "See what converted and why, with fixes ranked and routed straight into the next campaign as tracked work.",
        win: "Compounding, not resetting",
      },
    },
    enterprise: {
      imageAlt: "Bruno Mucheroni, founder and CEO of Checkgrow",
      label: "For enterprises",
      title: "Enterprise custom AI systems that drive growth.",
      body: "Large teams get the same growth system, shaped around how they already work: one knowledge core feeding every campaign, agent and report. Enterprises and scale-ups increasingly ask to self-host it: we build self-hosted, custom-developed setups that fit your stack, your security requirements and your scale, with your company knowledge structured for any AI model and kept under your own data sovereignty.",
    },
  },
  faqLink: "See all questions",
  finalCta: {
    logoAlt: "Checkgrow growth marketing platform logo",
    title: "Products are easy to build now. Checkgrow makes them easier to sell.",
    body: "Set Checkgrow up on your own company, competitors and website with a 30-day free trial. No credit card needed.",
  },
  scrollRail: {
    goTo: "Go to {label}",
    /* keyed by the section ids in MobileScrollRail.tsx */
    labels: {
      platform: "Platform",
      solution: "Solution",
      stories: "Real Stories",
      "use-cases": "Features",
      pricing: "Pricing",
      faq: "FAQ",
      waitlist: "Start for free",
    },
  },
  flow: {
    /* keyed by the step ids in FlowStrip.tsx */
    steps: {
      business: "Your business",
      create: "Create",
      reach: "Reach",
      measure: "Measure",
      improve: "Improve",
    },
    remembered: "what works gets remembered",
  },
} as const;
