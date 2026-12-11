import type { Localized } from "../../types";
import type { home as source } from "../en/home";

export const home: Localized<typeof source> = {
  hero: {
    label: "KI-natives Growth-Marketing",
    /* the hero heading (replaces the rotating title) */
    heading: "Infrastruktur, die Abläufe in Umsatz verwandelt",
    title: { before: "Die Go-to-Market-Engine, die", after: " kennenlernt." },
    rotatingWords: ["Ihr Produkt", "Ihre Kunden", "Ihren Markt", "Ihre Kanäle"],
    body: "Wachstum sollte nicht davon abhängen, wer gerade im Raum sitzt. Checkgrow bündelt alles, was Ihr Unternehmen weiß, in einem einzigen Betriebssystem: Es lernt, wird besser und arbeitet für jedes Team. So werden aus Wissen Kunden und Bekanntheit.",
    chat: {
      label: "KI-Assistent",
      model: "Modell:",
      modelAlt: "Modell {name} im KI-Marketing-Assistenten von Checkgrow",
      prompts: [
        "Welche Meta-Anzeigen konvertieren am besten?",
        "Wie viele Leads hatten wir diesen Monat?",
        "Wie viele Anmeldungen hatten wir diesen Monat?",
        "Was machen meine Wettbewerber in ihren Anzeigen?",
        "Kommentieren wir ein paar LinkedIn-Beiträge.",
        "Welche Trends sind diese Woche für uns wichtig?",
      ],
      /* the assistant's reasoning under each prompt, same order */
      reasoning: [
        "Vergleiche Ihre Meta-Ads-Ergebnisse…",
        "Lese Analytics-Daten…",
        "Prüfe Anmelde-Events…",
        "Durchsuche die Anzeigen Ihrer Wettbewerber…",
        "Suche passende LinkedIn-Beiträge…",
        "Lese die Markttrends dieser Woche…",
      ],
    },
    /* the two phrases in the light space after the hero */
    welcome: {
      title: "Willkommen bei Checkgrow",
      line: "KI, die Ihr Produkt, Ihre Marke und Ihren Markt kennt, bevor Sie ein Wort tippen.",
    },
    onboarding: {
      title: "Starten Sie das Onboarding Ihrer Marke.",
      website: "ihre-website.de",
    },
    knowledge: {
      title: "Bauen Sie Ihren Kontext auf",
      nodes: [
        {
          label: "Marke",
          tip: "Greifen Sie sofort auf das Design-System Ihrer Marke zu und behalten Sie den vollen Kontext für Ihre KI-Generierungen.",
          marks: ["vollen Kontext"],
        },
        {
          label: "ICP",
          tip: "Erfahren Sie genau, wer kauft und warum. Ihre idealen Kundenprofile fließen in jede Kampagne und jede Botschaft ein.",
          marks: ["idealen Kundenprofile"],
        },
        {
          label: "Anwendungsfälle",
          tip: "Erfassen Sie jeden Anwendungsfall Ihres Produkts, damit die KI dem richtigen Käufer das Richtige anbietet.",
          marks: ["richtigen Käufer"],
        },
        {
          label: "Produkte",
          tip: "Hinterlegen Sie Ihre Produkte einmal – damit jede KI-Ausgabe korrekt wiedergibt, was Sie verkaufen.",
          marks: ["KI-Ausgabe korrekt"],
        },
        {
          label: "Wettbewerber",
          tip: "Verfolgen Sie die Anzeigen Ihrer Wettbewerber und deren Positionierung, mit laufender KI-Gap-Analyse.",
          marks: ["Anzeigen Ihrer Wettbewerber"],
        },
        {
          label: "Social Media",
          tip: "Finden Sie die Gespräche, die zählen, und veröffentlichen Sie markengerechte Inhalte auf allen Kanälen.",
          marks: ["Finden Sie die Gespräche"],
        },
        {
          label: "Tracking",
          tip: "Alle Funnel-Events erfasst und KI-Reporting nur einen Klick entfernt.",
          marks: ["Funnel-Events"],
        },
        {
          label: "Kampagnen",
          tip: "Erstellen Sie Kampagnenstrategien für Meta, Google und LinkedIn und verknüpfen Sie sie mit Ihren Paid-Kanälen.",
          marks: ["Meta", "Google", "LinkedIn"],
        },
      ],
    },
    platform: {
      words: ["Marketing", "Operations", "Vertrieb", "Recherche", "Reporting"],
      details: ["Kampagnen", "Social Media", "Website", "Leads", "Wettbewerber", "Conversions", "KI-Agenten", "Insights"],
    },
    team: {
      title: "Ein lernendes Brain, ein Team, Wachstum, das sich selbst verstärkt.",
      portraits: [
        "Gründer",
        "Fabian, Analytics",
        "CFO",
        "Sofia, Kampagnenmanagerin",
        "Gründer",
        "Roberta, Go-to-Market",
        "CPO",
        "Mikai, Marketingmanager",
        "CEO",
        "Thomas",
      ],
    },
    scroll: "Scrollen",
  },
  trustpilot: {
    label: "Checkgrow ist auf Trustpilot mit 4,4 von 5 bewertet („Hervorragend“), basierend auf 12 Bewertungen",
    score: "4,4",
    rating: "Hervorragend",
    reviews: "12 Bewertungen",
  },
  logos: {
    title: "Unternehmen, die ihr Marketing mit Checkgrow ausbauen",
    label: "Logos von Unternehmen, die Checkgrow nutzen: Witrina, Qubinets, WESPA, Minka, Woodoz, Barner, Drooms, Engasco und Optika Anda",
    logoAlt: "Logo von {name}, Growth-Marketing-Kunde von Checkgrow",
  },
  credibility: {
    before: "Entstanden aus",
    strong: "15 Jahren Marketing-Praxis",
    after: ": erst Agentur, dann Plattform – geprägt von echten Problemen, nicht von Theorie.",
    worksAcross: "Funktioniert mit",
    modelAlt: "Logo von {name}, unterstützt von den KI-Marketing-Tools von Checkgrow",
    noLockIns: "kein Lock-in",
  },
  platformFilm: {
    /* the heading over the film (light panel) */
    title: "Nicht nur KI-Agenten. Ein komplettes KI-Betriebssystem für Ihr Unternehmen.",
    body: "Strategie, Inhalte, Kampagnen, Vertrieb und Reporting, gesteuert aus einem System, das Ihr Unternehmen kennt.",
    chaptersLabel: "Filmkapitel",
    chapters: ["Wissen", "Marketing", "Insights", "Vertrieb", "KI-Chat"],
    videoLabel: "Checkgrow-Plattformtour",
    tapForSound: "Für Ton tippen",
    restart: "Plattformfilm neu starten",
    mute: "Plattformfilm stummschalten",
    unmute: "Ton des Plattformfilms einschalten",
  },
  problem: {
    label: "Das Problem",
    title: "Jedes Marketing-Tool fängt bei null an.",
    body: "Fünf Tools heißt: Sie erklären Ihr Geschäft fünfmal – und dann wieder bei jeder neuen Kampagne, jeder Neueinstellung und jedem KI-Prompt. Nichts wird mitgenommen. Nichts merkt sich, was wirklich funktioniert hat. Und für Ihren eigenen Funnel sollten Sie keinen Datenanalysten brauchen.",
    hint: "Tippen Sie auf ein Tool und sehen Sie, was darin wirklich schiefläuft.",
    close: "{name} schließen",
    tools: {
      content: {
        name: "Content-Tool",
        state: "Kein Markenkontext",
        bullets: ["Texte, die nicht nach Ihnen klingen", "Blind für Produkte und Personas", "Redaktionsplan nach Gefühl, ohne Recherche", "Jeder Entwurf beginnt bei null"],
      },
      analytics: {
        name: "Analytics-Tool",
        state: "Daten, die niemand liest",
        bullets: ["Dashboards ohne Entscheidungen", "Events nie einem Funnel zugeordnet", "Paid-, Organic- und Website-Daten getrennt", "Nichts sagt, was als Nächstes zu tun ist"],
      },
      ads: {
        name: "Werbeplattform",
        state: "Kein Zielgruppenkontext",
        bullets: ["Kanäle ziehen in verschiedene Richtungen", "Beiträge boosten statt Strategie", "Kein ICP, keine strategische Zielgruppe", "Creatives geraten, nie verglichen"],
      },
      chatbot: {
        name: "KI-Chatbot",
        state: "Jedes Mal neu briefen",
        bullets: ["Verschiedene LLMs, keine gemeinsame Wissensquelle", "Wahllos hochgeladene PDFs, Chats in Dauerschleife", "Kontext in jeder Sitzung neu eingetippt", "Keine Automatisierung, kein Prompt-Handwerk"],
      },
      rivals: {
        name: "Wettbewerbs-Tabelle",
        state: "Montags schon veraltet",
        bullets: ["Einmal recherchiert, dann vergessen", "Kein Live-Blick auf Anzeigen der Konkurrenz", "Erkenntnisse erreichen nie die Kampagnen", "Bauchgefühl statt Signale"],
      },
    },
  },
  /* the platform's verticals (VerticalsGrid), keyed by id */
  verticals: {
    body: "Ihr ganzes Wachstum auf einer Plattform: Jeder Bereich greift auf dasselbe Firmen-Brain zu.",
    items: {
      integrations: { title: "Integrationen", description: "Verbinden Sie jeden Kanal und jedes Tool ein einziges Mal oder binden Sie Checkgrow über Checkgrow MCP in Ihren eigenen Stack ein." },
      projects: { title: "Projektmanagement", description: "Organisieren Sie teamübergreifende Aufgaben zwischen Menschen und KI-Agenten an einem Ort." },
      calendar: { title: "Kalender", description: "Jeder automatisierte Beitrag, jede Kampagne und jeder Launch in einem gemeinsamen Kalender." },
      campaigns: { title: "Kampagnen", description: "Steuern Sie Ihre Werbung auf Meta, Google Ads und LinkedIn mit KI." },
      social: { title: "Social Media", description: "Automatisieren Sie Beiträge, Antworten und Kommentare, immer markengerecht." },
      content: { title: "Inhalte", description: "Lassen Sie die KI nicht bei null anfangen: Sie bekommen trendbasierte Artikel, fertig zur Veröffentlichung." },
      website: { title: "Website-Audit", description: "Live-Feedback zu GEO, SEO und Conversion auf Ihrer Website." },
      sales: { title: "Vertrieb", description: "Lassen Sie die KI Ihre Zielaccounts finden und bewerten." },
      outreach: { title: "Sales-Outreach", description: "Ein KI-Sales-Brain, das LinkedIn- und E-Mail-Outreach in Ihrer Stimme übernimmt." },
      competitors: { title: "Wettbewerber", description: "Behalten Sie Änderungen, aktive Anzeigen und Launches Ihrer Wettbewerber live im Blick." },
      insights: { title: "Insights", description: "Alle Ihre Daten und KPIs an einem Ort, bereits ausgewertet." },
      chat: { title: "KI-Chat", description: "Chatten Sie mit Claude, GPT, Gemini, Perplexity oder Qwen, immer mit dem Kontext Ihres Unternehmens." },
    },
  },
  shift: {
    label: "Der Wandel",
    title: { first: "Ein vernetztes System.", second: "Mehr Raum für Wachstum." },
    imageAlt: "Eine Person blickt auf vernetzte Landschaften, die in einer Antwort zusammenlaufen – ein Bild für gemeinsame Marketing-Intelligenz.",
    benefits: {
      capacity: {
        title: "Automatisierte Recherche. Klarere Entscheidungen.",
        description: "Recherchen, Briefings und Reports auf Basis Ihrer Marke. Weniger Suchen. Mehr fundiertes Handeln.",
        stat: "8–25 Std.",
        label: "Kapazität zurückgewinnen",
        body: "Teamzeit pro Monat sollen frei werden – Zeit, die heute ins Suchen, Briefen und Reporting fließt.",
      },
      spend: {
        title: "Smartere Kampagnen. Vernetzte Kanäle.",
        description: "Bringen Sie Zielgruppensignale, Budgets und Tracking zusammen – über Ihre Tools und MCP-Integrationen hinweg.",
        stat: "3–10 %",
        label: "Budget schützen",
        body: "des adressierbaren Mediabudgets sollen vor schwachem Targeting und fehlerhaftem Tracking geschützt werden.",
      },
      throughput: {
        title: "Zentrale Marketing-Intelligenz.",
        description: "Eine Quelle für Ihre Marke, Ihre Zielgruppen und freigegebenes Wissen. Ein stärkerer Start für jede Kampagne.",
        stat: "40–70 %",
        label: "Mehr Output",
        body: "schnellere erste Entwürfe für Multichannel-Kampagnen – die Freigabe bleibt beim Menschen.",
      },
      memory: {
        title: "Ein Gedächtnis, das Ihre Daten versteht.",
        description: "Machen Sie freigegebene Arbeit und Performance zu gemeinsamem Wissen. So baut Ihr nächster Schritt auf dem auf, was funktioniert hat.",
        stat: "Jedes Ergebnis",
        label: "Wissen, das wächst",
        body: "fließt in die nächste Entscheidung ein. Freigegebene Strategien, Assets und Erkenntnisse verbessern den Kontext laufend.",
      },
    },
  },
  difference: {
    label: "Warum Checkgrow",
    title: "Kein weiteres KI-Tool. Ein Growth-Brain, mit dem Ihr Team lernt.",
    body: "Generische KI und Einzweck-Tools fangen bei null an und bleiben außerhalb Ihres Unternehmens. Checkgrow unterscheidet sich in drei entscheidenden Punkten.",
    items: {
      "growth-brain": {
        label: "Firmen-Brain für Wachstum",
        title: "Ein Brain für Marketing und Wachstum – kein Haufen aus Dateien und Prompts.",
        body: "Ihre Marke, Produkte, Zielgruppen und Ergebnisse liegen in einer zentralen Datenbank, nicht in Dateien und verstreuten Prompts. Kein Modell wird mit Ihren Daten trainiert: Checkgrow hält Ihr Wissen an einem Ort und gibt es an das Modell, das zur Aufgabe passt.",
      },
      learning: {
        label: "Der Mensch im Mittelpunkt",
        title: "Ihr Team wird besser im Marketing – einfach, indem es damit arbeitet.",
        body: "Checkgrow arbeitet mit Ihren eigenen Daten und erklärt, warum sich eine Zahl bewegt hat, nicht nur, dass sie es getan hat. Ihr Team bleibt eingebunden und wächst mit dem System.",
      },
      "self-host": {
        label: "Selbst gehostet und souverän",
        title: "Auf Ihrer eigenen Infrastruktur. Mit voller Datensouveränität.",
        body: "Hosten Sie Checkgrow in Ihrem eigenen Sicherheitsperimeter, nach Ihren eigenen Datenregeln. Ihr Wissen bleibt bereit für jedes KI-Modell, ohne Anbieter-Lock-in.",
      },
    },
    /* the badge on the self-hosted card, beside the EU flag */
    sovereigntyBadge: "KI-Souveränität",
    compare: "Checkgrow mit dem typischen Growth-Stack vergleichen",
  },
  caseStudies: {
    label: "Echte Geschichten",
    title: "Über 100 Marketing-Profis wachsen bereits mit Checkgrow.",
    body: "Gründer, CMOs und Macher, die ihr Wachstum mit Checkgrow vorangetrieben haben – in ihren eigenen Worten.",
    readStories: "Erfolgsgeschichten lesen",
    roleAt: "{role} bei {company}",
    showStory: "Geschichte von {person} anzeigen",
    demo: {
      title: "Demos lügen nicht.",
      body: "Sehen Sie, wie Checkgrow ein echtes Go-to-Market von Anfang bis Ende umsetzt: 2 Minuten 41 Sekunden, ein Take, ohne Schnitt.",
      watch: "Demo-Review ansehen",
      hide: "Demo ausblenden",
      badge: "2:41 · echte Demo, ohne Schnitt",
      question: "Ihr Marketing hakt und Sie zweifeln noch?",
    },
  },
  integrations: {
    label: "Integrationen",
    title: "Verbindet sich mit den Kanälen, die Sie schon nutzen.",
    body: "Verbinden Sie Analytics, Paid und Social ein einziges Mal. Jedes Modul liest dieselben Live-Daten, und was Sie lernen, fließt in die nächste Kampagne zurück.",
    logoAlt: "Logo von {name}",
    /* screen-reader note on links that open in a new tab */
    newTab: "(öffnet in einem neuen Tab)",
    roles: {
      mcp: "Verbinden Sie Claude, ChatGPT und andere KI-Apps mit Checkgrow",
      "google-analytics": "GA4-Events, Sitzungen und Funnel-Daten",
      "google-ads": "Werbeausgaben und Performance in einem Report",
      "meta-ads": "Kampagnen plus die Meta-Werbebibliothek",
      linkedin: "Gespräche, Anzeigenaktivität und Outreach",
      instagram: "Tracking von Creatorn und Profilen",
      n8n: "Automatisierungen, ausgelöst durch Aufgaben",
      tiktok: "Trends, Creator und Anzeigenaktivität",
      notion: "Seiten und Dokumente speisen die Wissensbasis",
      slack: "Updates und Freigaben dort, wo das Team spricht",
      supabase: "Produkt- und Kundendaten, live abgefragt",
      webhook: "Leads und Events an jedes System senden",
      x: "Posts auf X im Kalender planen",
      hubspot: "Leads in beide Richtungen mit HubSpot-Kontakten synchron",
      leadconnector: "Leads in beide Richtungen mit HighLevel-Kontakten synchron",
    },
    research: "Dazu eine Recherche-Ebene über Google News, Perplexity und Gemini – und für jede KI-Aufgabe Ihre Wahl zwischen OpenAI, Gemini und Claude.",
  },
  roles: {
    label: "Für wen",
    title: "Jedes Team hat seinen eigenen Grund, in einem System zu bleiben.",
    items: {
      founders: {
        who: "Gründer & CMOs",
        title: "Die Richtung einmal vorgeben",
        body: "Definieren Sie Marke, Angebot und Zielkunden ein einziges Mal. Alles, was danach entsteht, bleibt auf Linie – auch ohne Sie.",
        win: "Nie wieder neu briefen",
      },
      ops: {
        who: "Marketing- & Sales-Ops",
        title: "Mit echtem Tempo umsetzen",
        body: "Spezialisierte Agenten, die Ihr Produkt, Ihre Zielgruppe und Ihren Ton bereits kennen, erstellen Inhalte, Anzeigen, Outreach und Creatives.",
        win: "Minuten statt Wochen",
      },
      growth: {
        who: "Growth & Analytics",
        title: "Den Kreis schließen",
        body: "Sehen Sie, was konvertiert hat und warum – mit priorisierten Maßnahmen, die direkt als nachverfolgte Aufgaben in die nächste Kampagne fließen.",
        win: "Aufbauen statt neu anfangen",
      },
    },
    enterprise: {
      imageAlt: "Bruno Mucheroni, Gründer und CEO von Checkgrow",
      label: "Für Großunternehmen",
      title: "Individuelle KI-Systeme, die Großunternehmen wachsen lassen.",
      body: "Große Teams bekommen dasselbe Growth-System, zugeschnitten auf ihre bestehende Arbeitsweise: ein Wissenskern, der jede Kampagne, jeden Agenten und jeden Report speist. Immer mehr Großunternehmen und Scale-ups möchten es selbst hosten: Wir entwickeln selbst gehostete, individuelle Setups, die zu Ihrem Stack, Ihren Sicherheitsanforderungen und Ihrer Größe passen – mit Ihrem Unternehmenswissen strukturiert für jedes KI-Modell und unter Ihrer eigenen Datensouveränität.",
    },
  },
  faqLink: "Alle Fragen ansehen",
  finalCta: {
    logoAlt: "Logo der Growth-Marketing-Plattform Checkgrow",
    title: "Produkte zu bauen ist heute leicht. Checkgrow macht es leichter, sie zu verkaufen.",
    body: "Richten Sie Checkgrow mit Ihrem eigenen Unternehmen, Ihren Wettbewerbern und Ihrer Website ein – 30 Tage kostenlos. Keine Kreditkarte nötig.",
  },
  scrollRail: {
    goTo: "Zu {label}",
    labels: {
      platform: "Plattform",
      solution: "Lösung",
      stories: "Echte Geschichten",
      "use-cases": "Funktionen",
      pricing: "Preise",
      faq: "FAQ",
      waitlist: "Kostenlos starten",
    },
  },
  flow: {
    steps: {
      business: "Ihr Unternehmen",
      create: "Erstellen",
      reach: "Erreichen",
      measure: "Messen",
      improve: "Verbessern",
    },
    remembered: "was funktioniert, bleibt im Gedächtnis",
  },
};
