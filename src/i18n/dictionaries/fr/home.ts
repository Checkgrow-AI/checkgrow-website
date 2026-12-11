import type { Localized } from "../../types";
import type { home as source } from "../en/home";

export const home: Localized<typeof source> = {
  hero: {
    label: "Le growth marketing nativement IA",
    /* the hero heading (replaces the rotating title) */
    heading: "L’infrastructure qui transforme vos opérations en revenus",
    /* the rotating word sits between `before` and `after` */
    title: { before: "Le moteur go-to-market qui apprend de", after: "." },
    rotatingWords: ["votre produit", "vos acheteurs", "votre marché", "vos canaux"],
    body: "La croissance ne devrait pas dépendre de qui est autour de la table. Checkgrow réunit tout ce que votre entreprise sait dans un seul et unique système d’exploitation, qui apprend, s’améliore et travaille pour chaque équipe. Il transforme vos connaissances en clients et en notoriété.",
    chat: {
      label: "Assistant IA",
      model: "Modèle :",
      modelAlt: "Modèle {name} dans l’assistant marketing IA de Checkgrow",
      prompts: [
        "Quelles publicités Meta convertissent le mieux ?",
        "Combien de leads avons-nous eus ce mois-ci ?",
        "Combien d’inscriptions avons-nous eues ce mois-ci ?",
        "Parle-moi des publicités de mes concurrents.",
        "Commentons quelques posts LinkedIn.",
        "Quelles sont les dernières tendances pour nous cette semaine ?",
      ],
      /* the assistant's reasoning under each prompt, same order */
      reasoning: [
        "Comparaison de vos résultats Meta Ads…",
        "Lecture des données analytics…",
        "Vérification des inscriptions…",
        "Analyse des publicités de vos concurrents…",
        "Recherche de posts LinkedIn pertinents…",
        "Lecture des tendances de la semaine…",
      ],
    },
    /* the two phrases in the light space after the hero */
    welcome: {
      title: "Bienvenue sur Checkgrow",
      line: "Une IA qui connaît votre produit, votre marque et votre marché avant même que vous tapiez un mot.",
    },
    onboarding: {
      title: "Lancez l’onboarding de votre marque.",
      /* typed into the field as the visitor scrolls */
      website: "votresite.fr",
    },
    knowledge: {
      title: "Construisez votre contexte",
      nodes: [
        {
          label: "Marque",
          tip: "Accédez instantanément à la charte graphique de votre marque et gardez tout le contexte pour vos générations IA.",
          marks: ["tout le contexte"],
        },
        {
          label: "ICP",
          tip: "Sachez exactement qui achète et pourquoi. Vos profils clients idéaux alimentent chaque campagne et chaque message.",
          marks: ["profils clients idéaux"],
        },
        {
          label: "Cas d’usage",
          tip: "Recensez tous les problèmes que résout votre produit, pour que l’IA propose le bon cas d’usage au bon acheteur.",
          marks: ["bon acheteur"],
        },
        {
          label: "Produits",
          tip: "Renseignez vos produits une seule fois : chaque contenu IA reste exact sur ce que vous vendez.",
          marks: ["contenu IA reste exact"],
        },
        {
          label: "Concurrents",
          tip: "Suivez les publicités de vos concurrents et leur positionnement, avec une analyse IA des écarts en temps réel.",
          marks: ["publicités de vos concurrents"],
        },
        {
          label: "Réseaux sociaux",
          tip: "Repérez les conversations qui comptent et publiez des contenus fidèles à votre marque sur tous vos canaux.",
          marks: ["Repérez les conversations"],
        },
        {
          label: "Tracking",
          tip: "Suivez tous les événements de votre tunnel de conversion et obtenez un reporting IA en un clic.",
          marks: ["événements de votre tunnel de conversion"],
        },
        {
          label: "Campagnes",
          tip: "Générez vos stratégies de campagne Meta, Google et LinkedIn et reliez-les à vos canaux payants.",
          marks: ["Meta", "Google", "LinkedIn"],
        },
      ],
    },
    platform: {
      /* the first word is the centre of the constellation */
      words: ["Marketing", "Opérations", "Ventes", "Recherche", "Reporting"],
      details: ["Campagnes", "Réseaux sociaux", "Site web", "Leads", "Concurrents", "Conversions", "Agents IA", "Insights"],
    },
    team: {
      title: "Un cerveau qui apprend, une seule équipe, une croissance qui se démultiplie.",
      /* portrait alt texts, in the order of the portraits */
      portraits: [
        "Fondateur",
        "Fabian, analyse de données",
        "CFO",
        "Sofia, cheffe de campagne",
        "Fondateur",
        "Roberta, stratégie go-to-market",
        "CPO",
        "Mikai, responsable marketing",
        "CEO",
        "Thomas",
      ],
    },
    scroll: "Défiler",
  },
  trustpilot: {
    label: "Checkgrow est noté 4,4 sur 5 (Excellent) sur la base de 12 avis Trustpilot",
    score: "4,4",
    rating: "Excellent",
    reviews: "12 avis",
  },
  logos: {
    title: "Ces entreprises font grandir leur marketing avec Checkgrow",
    label: "Logos d’entreprises qui utilisent Checkgrow : Witrina, Qubinets, WESPA, Minka, Woodoz, Barner, Drooms, Engasco et Optika Anda",
    logoAlt: "Logo de {name}, client growth marketing de Checkgrow",
  },
  credibility: {
    /* before <strong>strong</strong>after */
    before: "Né de",
    strong: "15 ans de marketing sur le terrain",
    after: " : une agence avant d’être une plateforme, façonnée par de vrais problèmes, pas par la théorie.",
    worksAcross: "Compatible avec",
    modelAlt: "Logo de {name}, pris en charge par les outils marketing IA de Checkgrow",
    noLockIns: "sans dépendance",
  },
  platformFilm: {
    /* the heading over the film (light panel) */
    title: "Bien plus que des agents IA. Un système d’exploitation IA complet pour votre entreprise.",
    body: "Stratégie, contenus, campagnes, ventes et reporting, pilotés depuis un seul système qui connaît votre activité.",
    chaptersLabel: "Chapitres du film",
    /* same order as the chapter timestamps in PlatformFilm */
    chapters: ["Connaissances", "Marketing", "Insights", "Ventes", "Chat IA"],
    videoLabel: "Visite guidée de la plateforme Checkgrow",
    tapForSound: "Activer le son",
    restart: "Relancer le film de la plateforme",
    mute: "Couper le son du film",
    unmute: "Activer le son du film",
  },
  problem: {
    label: "Le problème",
    title: "Chaque outil marketing repart de zéro.",
    body: "Cinq outils, c’est expliquer votre activité cinq fois, puis encore à chaque nouvelle campagne, chaque recrutement, chaque prompt IA. Rien ne se transmet. Rien ne retient ce qui a vraiment marché. Vous ne devriez pas avoir besoin d’un data analyst pour lire votre propre tunnel de conversion.",
    hint: "Touchez un outil pour voir ce qui coince vraiment à l’intérieur.",
    close: "Fermer {name}",
    /* keyed by the tool ids in src/lib/problemCards.ts */
    tools: {
      content: {
        name: "Outil de contenu",
        state: "Aucun contexte de marque",
        bullets: ["Des textes qui ne vous ressemblent pas", "Aveugle à vos produits et personas", "Un calendrier au doigt mouillé, sans recherche", "Chaque brouillon part d’une page blanche"],
      },
      analytics: {
        name: "Outil d’analyse",
        state: "Des données que personne ne lit",
        bullets: ["Des tableaux de bord sans décisions", "Des événements jamais reliés au tunnel de conversion", "Payant, organique et site en silos", "Rien ne dit quoi faire ensuite"],
      },
      ads: {
        name: "Régie publicitaire",
        state: "Aucun contexte d’audience",
        bullets: ["Des canaux qui tirent chacun de leur côté", "Des posts boostés au lieu d’une stratégie", "Pas d’ICP, pas d’audience stratégique", "Des créations au hasard, jamais comparées"],
      },
      chatbot: {
        name: "Chatbot IA",
        state: "Tout réexpliquer à chaque fois",
        bullets: ["Plusieurs LLM, aucune source de vérité unique", "Des PDF envoyés au hasard, des chats répétés", "Le contexte retapé à chaque session", "Ni automatisations, ni maîtrise des prompts"],
      },
      rivals: {
        name: "Tableur concurrents",
        state: "Périmé dès lundi",
        bullets: ["Une étude faite une fois, puis oubliée", "Aucune vue en direct des pubs concurrentes", "Des insights qui n’atteignent jamais les campagnes", "L’intuition à la place des signaux"],
      },
    },
  },
  /* the platform's verticals (VerticalsGrid), keyed by id */
  verticals: {
    body: "Tous les leviers de votre croissance sur une seule plateforme, alimentés par le même cerveau de l’entreprise.",
    items: {
      integrations: { title: "Intégrations", description: "Connectez une fois tous vos canaux et outils, ou branchez Checkgrow sur votre propre stack avec le Checkgrow MCP." },
      projects: { title: "Gestion de projets", description: "Coordonnez au même endroit les tâches transverses entre vos équipes et les agents IA." },
      calendar: { title: "Calendrier", description: "Tous vos posts automatisés, campagnes et lancements dans un seul calendrier partagé." },
      campaigns: { title: "Campagnes", description: "Gérez vos publicités Meta, Google Ads et LinkedIn avec l’IA." },
      social: { title: "Réseaux sociaux", description: "Automatisez publications, réponses et commentaires, toujours dans le ton de votre marque." },
      content: { title: "Contenus", description: "Ne demandez plus à l’IA de partir d’une page blanche : recevez des articles inspirés des tendances, prêts à publier." },
      website: { title: "Site web", description: "Des retours GEO, SEO et conversion en direct sur votre site." },
      sales: { title: "Ventes", description: "Laissez l’IA trouver et noter vos comptes cibles." },
      outreach: { title: "Prospection commerciale", description: "Un cerveau commercial IA qui mène votre prospection LinkedIn et e-mail avec votre voix." },
      competitors: { title: "Concurrents", description: "Suivez en direct les changements, les publicités actives et les lancements de vos concurrents." },
      insights: { title: "Insights", description: "Toutes vos données et vos KPI au même endroit, déjà analysés." },
      chat: { title: "Chat IA", description: "Discutez avec Claude, GPT, Gemini, Perplexity ou Qwen, nourris du contexte de votre entreprise." },
    },
  },
  shift: {
    label: "Le tournant",
    /* two lines, with a line break between them */
    title: { first: "Un seul système connecté.", second: "Plus de place pour grandir." },
    imageAlt: "Une personne face à des paysages reliés qui convergent vers une seule réponse, image d’une intelligence marketing partagée.",
    /* keyed by the benefit ids in src/lib/shiftStory.ts */
    benefits: {
      capacity: {
        title: "Une recherche automatisée. Des décisions plus claires.",
        description: "Recherches, briefs et rapports, ancrés dans votre marque. Moins de temps à chercher. Plus d’actions éclairées.",
        stat: "8–25 h",
        label: "Libérer du temps",
        body: "de temps d’équipe par mois que Checkgrow est conçu pour vous rendre, en moins de recherches, de briefs et de reporting.",
      },
      spend: {
        title: "Des campagnes plus intelligentes. Des canaux connectés.",
        description: "Réunissez signaux d’audience, budgets et tracking à travers vos outils et vos intégrations MCP.",
        stat: "3–10 %",
        label: "Protéger le budget",
        body: "du budget média adressable que Checkgrow est conçu pour protéger d’un ciblage faible et d’un tracking défaillant.",
      },
      throughput: {
        title: "Une intelligence marketing centralisée.",
        description: "Une seule source pour votre marque, vos audiences et vos connaissances validées. Un meilleur départ pour chaque campagne.",
        stat: "40–70 %",
        label: "Produire plus",
        body: "de gain de vitesse sur les premiers jets de vos campagnes multicanales, toujours avec validation humaine.",
      },
      memory: {
        title: "Une mémoire qui parle le langage de vos données.",
        description: "Transformez le travail validé et les performances en connaissances partagées. Que votre prochaine action s’appuie sur ce qui a marché.",
        stat: "Chaque résultat",
        label: "Capitaliser",
        body: "nourrit la décision suivante. Stratégies, contenus et enseignements validés enrichissent sans cesse le contexte.",
      },
    },
  },
  difference: {
    label: "Pourquoi Checkgrow",
    title: "Pas un outil d’IA de plus. Un cerveau de croissance avec lequel votre équipe progresse.",
    body: "L’IA générique et les outils spécialisés repartent de zéro et restent en dehors de votre entreprise. Checkgrow est différent sur trois points qui comptent.",
    /* keyed by the ids in src/lib/differentiators.ts */
    items: {
      "growth-brain": {
        label: "Cerveau de l’entreprise pour la croissance",
        title: "Un cerveau conçu pour le marketing et la croissance, pas une pile de fichiers et de prompts.",
        body: "Votre marque, vos produits, vos audiences et vos résultats vivent dans une base de données centrale, pas dans des fichiers et des prompts épars. Aucun modèle n’est entraîné sur vos données : Checkgrow garde vos connaissances au même endroit et les transmet au modèle le plus adapté à chaque tâche.",
      },
      learning: {
        label: "Lien humain",
        title: "Votre équipe progresse en marketing en l’utilisant.",
        body: "Checkgrow travaille sur vos propres données et explique pourquoi un chiffre a bougé, pas seulement qu’il a bougé. Vos équipes restent aux commandes et grandissent avec le système.",
      },
      "self-host": {
        label: "Auto-hébergé et souverain",
        title: "Hébergez-le sur votre propre infrastructure. Gardez vos données souveraines.",
        body: "Hébergez Checkgrow dans votre propre périmètre de sécurité, selon vos propres règles en matière de données. Vos connaissances restent prêtes pour n’importe quel modèle d’IA, sans dépendance à un éditeur.",
      },
    },
    /* the badge on the self-hosted card, beside the EU flag */
    sovereigntyBadge: "IA souveraine",
    compare: "Comparer Checkgrow à la stack growth classique",
  },
  caseStudies: {
    label: "Histoires vraies",
    title: "Plus de 100 experts marketing grandissent déjà avec Checkgrow.",
    body: "Des fondateurs, des CMO et des opérationnels racontent, avec leurs propres mots, comment ils ont piloté leur croissance avec Checkgrow.",
    readStories: "Lire les témoignages clients",
    /* portrait alt when a testimonial has no attribution line */
    roleAt: "{role} chez {company}",
    showStory: "Voir le témoignage de {person}",
    demo: {
      title: "Les démos ne mentent pas.",
      body: "Regardez Checkgrow piloter un vrai go-to-market de bout en bout : 2 minutes 41, une seule prise, sans coupure.",
      watch: "Voir notre démo commentée",
      hide: "Masquer la démo",
      badge: "2:41 · vraie démo, sans coupure",
      question: "Votre marketing vous donne du fil à retordre et vous hésitez encore ?",
    },
  },
  integrations: {
    label: "Intégrations",
    title: "Se branche sur les canaux que vous utilisez déjà.",
    body: "Connectez une fois vos outils d’analytics, de publicité et de réseaux sociaux. Chaque module lit les mêmes données en direct, et ce que vous apprenez nourrit la campagne suivante.",
    logoAlt: "Logo {name}",
    /* what each integration brings, keyed by the ids in Integrations.tsx */
    /* screen-reader note on links that open in a new tab */
    newTab: "(s’ouvre dans un nouvel onglet)",
    roles: {
      mcp: "Connectez Claude, ChatGPT et vos autres apps d’IA à Checkgrow",
      "google-analytics": "Événements, sessions et données de funnel GA4",
      "google-ads": "Dépenses et performances payantes dans un seul rapport",
      "meta-ads": "Les campagnes, plus la bibliothèque publicitaire Meta",
      linkedin: "Conversations, activité publicitaire et prospection",
      instagram: "Suivi des créateurs et des profils",
      n8n: "Automatisations déclenchées depuis les tâches",
      tiktok: "Tendances, créateurs et activité publicitaire",
      notion: "Pages et documents alimentent la base de connaissances",
      slack: "Mises à jour et validations là où l’équipe échange",
      supabase: "Données produit et clients, interrogées en direct",
      webhook: "Envoyez leads et événements vers n’importe quel système",
      x: "Planifiez vos posts X depuis le Calendrier",
      hubspot: "Leads synchronisés dans les deux sens avec les contacts HubSpot",
      leadconnector: "Leads synchronisés dans les deux sens avec les contacts HighLevel",
    },
    research: "Avec en plus une couche de recherche sur Google News, Perplexity et Gemini, et le choix entre OpenAI, Gemini ou Claude pour chaque tâche d’IA.",
  },
  roles: {
    label: "Pour qui",
    title: "Chaque équipe a sa raison de rester dans un seul système.",
    /* keyed by the role ids in Roles.tsx */
    items: {
      founders: {
        who: "Fondateurs et CMO",
        title: "Fixez le cap une fois",
        body: "Définissez la marque, l’offre et l’acheteur cible une seule fois. Tout ce qui est produit ensuite reste fidèle au message, sans que vous ayez à intervenir.",
        win: "Fini les briefs à répétition",
      },
      ops: {
        who: "Marketing ops et sales ops",
        title: "Passez à la vitesse supérieure",
        body: "Des agents spécialisés produisent contenus, publicités, messages de prospection et créations qui connaissent déjà votre produit, votre audience et votre ton.",
        win: "Des semaines aux minutes",
      },
      growth: {
        who: "Growth et analytics",
        title: "Bouclez la boucle",
        body: "Voyez ce qui a converti et pourquoi, avec des correctifs classés par priorité et envoyés directement dans la campagne suivante, sous forme de tâches suivies.",
        win: "Capitaliser au lieu de repartir de zéro",
      },
    },
    enterprise: {
      imageAlt: "Bruno Mucheroni, fondateur et CEO de Checkgrow",
      label: "Pour les grandes entreprises",
      title: "Des systèmes d’IA sur mesure pour accélérer la croissance des grandes entreprises.",
      body: "Les grandes équipes bénéficient du même système de croissance, adapté à leur façon de travailler : un socle de connaissances unique qui alimente chaque campagne, chaque agent et chaque rapport. Grandes entreprises et scale-ups sont de plus en plus nombreuses à vouloir l’auto-héberger : nous construisons des déploiements auto-hébergés et développés sur mesure, adaptés à votre stack, à vos exigences de sécurité et à votre échelle, avec des connaissances structurées pour n’importe quel modèle d’IA et gardées sous votre propre souveraineté des données.",
    },
  },
  faqLink: "Voir toutes les questions",
  finalCta: {
    logoAlt: "Logo de la plateforme de growth marketing Checkgrow",
    title: "Créer un produit est devenu facile. Checkgrow le rend plus facile à vendre.",
    body: "Configurez Checkgrow sur votre entreprise, vos concurrents et votre site avec un essai gratuit de 30 jours. Sans carte bancaire.",
  },
  scrollRail: {
    goTo: "Aller à {label}",
    /* keyed by the section ids in MobileScrollRail.tsx */
    labels: {
      platform: "Plateforme",
      solution: "Solution",
      stories: "Histoires vraies",
      "use-cases": "Fonctionnalités",
      pricing: "Tarifs",
      faq: "FAQ",
      waitlist: "Commencer gratuitement",
    },
  },
  flow: {
    /* keyed by the step ids in FlowStrip.tsx */
    steps: {
      business: "Votre activité",
      create: "Créer",
      reach: "Diffuser",
      measure: "Mesurer",
      improve: "Améliorer",
    },
    remembered: "ce qui marche est mémorisé",
  },
};
