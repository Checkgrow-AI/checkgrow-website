import type { Localized } from "../../types";
import type { markdown as source } from "../en/markdown";

export const markdown: Localized<typeof source> = {
  source: "Quelle: {url}",
  contact: {
    title: "Kontakt",
    startFree: "Kostenlos starten (30 Tage kostenlos testen, keine Kreditkarte nötig): {url}",
    contactSales: "Vertrieb kontaktieren: {url}",
    email: "E-Mail: {email}",
    trustpilot: "Trustpilot-Bewertungen: {url}",
  },
  pages: {
    home: {
      title: "Checkgrow: KI-natives Growth-Marketing",
      description:
        "Die Go-to-Market-Engine, die Ihr Produkt, Ihre Kunden, Ihren Markt und Ihre Kanäle kennenlernt: ein Firmen-Brain für Strategie, Inhalte, Kampagnen, Sales Intelligence und Reporting.",
    },
    sales: {
      title: "Checkgrow Sales",
      description:
        "Das KI-Sales-Brain für Go-to-Market-Teams: nach ICP priorisierte Listen, freigegebener LinkedIn-Outreach in der Stimme jedes Vertrieblers, vorsortierte Antworten und ein Vertriebsverlauf, den die Führung jederzeit nachvollziehen kann.",
    },
    faq: {
      title: "Checkgrow-FAQ",
      description:
        "Antworten zu Checkgrow: die Plattform, wie sie Ihr Unternehmen kennenlernt, Integrationen und KI-Modelle, LinkedIn-Outreach, Preise und Pläne sowie Datensicherheit und DSGVO.",
    },
    pricing: { title: "Checkgrow-Preise" },
    features: {
      title: "Checkgrow-Funktionen",
      description:
        "Jede Funktion der Plattform in drei Schritten: Wissenszentrum, Insights, Kampagnen, Creative Studio, Inhalte, Social Media, Wettbewerber, Vertrieb und KI-Assistent.",
    },
    useCases: {
      title: "Checkgrow-Anwendungsfälle",
      description: "Wie Marketing-Teams mit Checkgrow ihre Marketing-Operations steuern, mit markenkundiger KI arbeiten und an die Geschäftsführung berichten.",
    },
    stories: {
      title: "Checkgrow: Erfolgsgeschichten im Growth-Marketing",
      description: "Wie echte Teams mit Checkgrow wachsen: mehr Buchungen, mehr Leads und niedrigere Kosten pro Kauf, jede Zahl datiert und vom Kunden bestätigt.",
    },
    news: {
      title: "Checkgrow News",
      description: "Praxisnahe Tutorials und Security-Updates von Checkgrow.",
    },
  },
  pricing: {
    intro:
      "Vier Pläne – von einer Marke über ein Growth-Team bis zu einer Plattform, die um Ihre Organisation herum gebaut ist. Alle Preise zzgl. MwSt.; bei jährlicher Abrechnung sparen Sie 10 %. Growth Credits lassen sich in jedem Plan jederzeit aufstocken.",
    plansTitle: "Pläne",
    customPricing: "individuelle Preise",
    perMonth: "{amount} pro Monat",
    billedAnnually: "Bei jährlicher Abrechnung: {monthly} pro Monat ({yearly} pro Jahr).",
    service: "Betreuung: {title}.",
    roles: "Rollen: {roles}.",
    getStarted: "Loslegen: {cta} ({url}). {note}.",
    replacesTitle: "Was Checkgrow ersetzt",
    replacesIntro:
      "Ein typischer Growth-Stack umfasst elf Abos, rund {total} pro Monat – noch ohne Nutzerlizenzen und Mehrverbrauch. Die Drittanbieter-Tools sind Beispiele ihrer Kategorie zu typischen Listenpreisen.",
    table: {
      categoryHeading: "Kategorie",
      tools: "Typische Tools",
      price: "Typischer Preis",
      inCheckgrow: "Bei Checkgrow",
      perMonth: "{amount}/Monat",
    },
    questionsTitle: "Fragen zu den Preisen",
  },
  home: {
    intro:
      "Die Go-to-Market-Engine, die Ihr Produkt, Ihre Kunden, Ihren Markt und Ihre Kanäle kennenlernt. Wachstum sollte nicht davon abhängen, wer gerade im Raum sitzt. Checkgrow bündelt alles, was Ihr Unternehmen weiß, in einem einzigen Betriebssystem: Es lernt, wird besser und arbeitet für jedes Team. So werden aus Wissen Kunden und Bekanntheit.",
    positioning:
      "Positionierung: KI-natives Growth-Marketing. Gebaut für CMOs, Marketing-Teams in Großunternehmen, Marketing- und Sales-Operations, Growth- und Analytics-Teams sowie Gründer. Funktioniert mit OpenAI, Google Gemini, Anthropic Claude und Perplexity, ohne Lock-in bei einem Modell. Auf Trustpilot mit 4,4 („Hervorragend“) bewertet, basierend auf 12 Bewertungen.",
    problemTitle: "Das Problem: Jedes Marketing-Tool fängt bei null an",
    problemBody:
      "Fünf Tools heißt: Sie erklären Ihr Geschäft fünfmal – und dann wieder bei jeder neuen Kampagne, jeder Neueinstellung und jedem KI-Prompt. Nichts wird mitgenommen. Nichts merkt sich, was wirklich funktioniert hat. Und für Ihren eigenen Funnel sollten Sie keinen Datenanalysten brauchen.",
    shiftTitle: "Was sich mit Checkgrow ändert",
    whyTitle: "Warum Checkgrow: kein weiteres KI-Tool",
    featuresTitle: "Funktionen in der Praxis",
    everyFeature: "Jede Funktion, Schritt für Schritt: {link}",
    featuresLink: "Funktionen",
    customersTitle: "Was Kunden sagen",
    caseStudies: "Fallstudien unserer Kunden: {link}",
    successStoriesLink: "Erfolgsgeschichten",
    useCasesTitle: "Anwendungsfälle",
    integrationsTitle: "Integrationen",
    whoTitle: "Für wen",
    who: [
      "Gründer & CMOs: die Richtung einmal vorgeben. Definieren Sie Marke, Angebot und Zielkunden ein einziges Mal; alles, was danach entsteht, bleibt auf Linie.",
      "Marketing- & Sales-Ops: mit echtem Tempo umsetzen. Spezialisierte Agenten, die Ihr Produkt, Ihre Zielgruppe und Ihren Ton bereits kennen, erstellen Inhalte, Anzeigen, Outreach und Creatives.",
      "Growth & Analytics: den Kreis schließen. Sehen Sie, was konvertiert hat und warum – mit priorisierten Maßnahmen, die als nachverfolgte Aufgaben in die nächste Kampagne fließen.",
      "Großunternehmen: individuelle KI-Systeme, die Wachstum antreiben – auch selbst gehostete und individuell entwickelte Setups, die zu Ihrem Stack, Ihren Sicherheitsanforderungen und Ihrer Datensouveränität passen.",
    ],
    pricingTitle: "Preise",
    custom: "individuell",
    perMonth: "{amount}/Monat",
    fullPlans: "Alle Details zu den Plänen: {link}",
    pricingLink: "Preise",
    faqTitle: "FAQ",
    everyQuestion: "Alle Fragen, nach Themen sortiert: {link}",
    faqLink: "FAQ",
  },
  sales: {
    startFree: "Kostenlos starten (30 Tage kostenlos testen): {url}. Vertrieb kontaktieren: {sales}",
    modulesTitle: "Drei Module, ein Sales-Brain",
    whyTitle: "Warum Checkgrow Sales",
    whyBody:
      "Die meisten Tools versenden Nachrichten. Checkgrow baut Ihr Sales-Brain: Jedes Gespräch wird zu Unternehmenswissen – ein eigener Datensatz darüber, worauf Ihre Käufer reagieren, in Ihrem Besitz und mit jedem Vertriebler wertvoller.",
    enterpriseTitle: "Gebaut für Go-to-Market in Großunternehmen",
    faqTitle: "FAQ",
  },
  faq: {
    intro: "Alles, was Teams zu Checkgrow fragen: die Plattform, das Firmen-Brain, Integrationen und KI-Modelle, Sales-Outreach, Preise und Sicherheit.",
  },
  features: {
    intro: "Jede Funktion von Checkgrow in drei Schritten. Alle Funktionen greifen auf ein gemeinsames Wissenszentrum zu und kennen deshalb Ihre Marke, Ihre Produkte und Ihre Käufer bereits.",
  },
  useCases: {
    intro:
      "Die Aufgaben, mit denen Marketing-Teams zu Checkgrow kommen, von Anfang bis Ende: das Problem, vier Schritte in der Plattform, das Ergebnis und ein ehrliches FAQ, das auch sagt, was Checkgrow nicht kann.",
  },
  useCase: {
    meta: "Anwendungsfall: {feature}. Aktualisiert am {date}.",
    inShortTitle: "Kurz gesagt",
    builtFor: "Entwickelt für: {audiences}. {worksWithLabel}: {tools}.",
    problemTitle: "Das Problem: {title}",
    howTitle: "So funktioniert es in Checkgrow",
    outcomeTitle: "Das Ergebnis",
    proofTitle: "Belege von Kunden",
    faqTitle: "FAQ",
    relatedTitle: "Verwandte Anwendungsfälle",
  },
  stories: {
    intro: "Echte Teams, echte Zahlen: wie Unternehmen ihr Wachstum mit Checkgrow planen, umsetzen und messen. Jede Zahl ist datiert und vom Kunden bestätigt.",
    storiesTitle: "Erfolgsgeschichten unserer Kunden",
    testimonialsTitle: "Was Kunden sagen",
  },
  news: {
    intro: "Praxisnahe Tutorials und Security-Updates von Checkgrow.",
  },
  story: {
    meta: "Erfolgsgeschichte · {kicker} · Veröffentlicht am {date}",
    takeawaysTitle: "Das Wichtigste in Kürze",
    aboutTitle: "Über {company}",
    featuresUsed: "Genutzte Checkgrow-Funktionen: {features}.",
    faqTitle: "FAQ",
  },
  tutorial: {
    meta: "Tutorial · {category} · Veröffentlicht am {date}",
    beforeYouStart: "Bevor Sie beginnen:",
    videosTitle: "Videos",
    stepsTitle: "Schritt für Schritt",
    takeawayTitle: "Fazit",
  },
  security: {
    meta: "Security-Update · Veröffentlicht am {date}",
    disclaimer: "Beruht auf interner Prüfung und Release-Nachweisen; keine unabhängige Bestätigung durch einen Penetrationstest und keine Compliance-Zertifizierung.",
  },
  llms: {
    intro:
      "Checkgrow ist eine KI-native Growth-Marketing-Plattform: eine Go-to-Market-Engine, die Ihr Produkt, Ihre Kunden, Ihren Markt und Ihre Kanäle kennenlernt. Ein Firmen-Brain, strukturiert für Marketing und Wachstum, speist Strategie, Inhalte, Kampagnen, Sales Intelligence und Reporting – und jedes Ergebnis fließt dorthin zurück. Pläne ab {from} pro Monat.",
    facts: [
      "Gebaut für CMOs, Marketing-Teams in Großunternehmen, Marketing- und Sales-Operations, Growth-Teams, Agenturen und Gründer.",
      "Pläne: Business 499 €/Monat (1 Marke, 3 Teammitglieder, 5.000 Growth Credits pro Monat, Sales-Add-on 149 €/Monat), Agency 997 €/Monat (unbegrenzt viele Marken und Kundenunternehmen, 5 Teammitglieder, 10.000 Growth Credits pro Monat, Sales-Add-on 149 €/Monat), Growth 4.997 €/Monat (eigenes Growth-Team, unbegrenzt viele Teammitglieder, 50.000 Growth Credits pro Monat, Sales inklusive, bis zu 3 Werbekonten), Enterprise individuell (White-Label, selbst gehostet). Alle Preise zzgl. MwSt.",
      "Integriert GA4, Google Ads, Meta Ads, Instagram, LinkedIn, X, HubSpot, Zoho CRM, GoHighLevel, Notion, n8n und Webhooks; funktioniert mit OpenAI, Google Gemini, Anthropic Claude und Perplexity, ohne Lock-in bei einem Modell.",
      "Die Daten gehören den Kunden; Großunternehmen können Checkgrow für ihre Datensouveränität selbst hosten.",
      "Jeder Link unten führt zu Markdown: Jede Seite ist unter ihrer URL mit angehängtem .md erreichbar ({homeMd} für die Startseite) oder wenn Sie die Seite mit Accept: text/markdown anfordern.",
    ],
    keyPagesTitle: "Wichtige Seiten",
    useCasesTitle: "Anwendungsfälle",
    successStoriesTitle: "Erfolgsgeschichten",
    tutorialsTitle: "Tutorials und Sicherheit",
    optionalTitle: "Optional",
    fullContent: "Gesamter Website-Inhalt in einer Datei",
    fullContentNote: "alle oben genannten Seiten in Markdown.",
    startFree: "Kostenlos starten (30 Tage kostenlos testen)",
    contactSales: "Vertrieb kontaktieren",
    sitemap: "Sitemap",
    /* llms.txt lists every language; each has its own llms.txt and markdown pages */
    languagesTitle: "Sprachen",
    languagesIntro: "Die gesamte Website, einschließlich dieser Markdown-Versionen, gibt es auch in diesen Sprachen:",
  },
};
