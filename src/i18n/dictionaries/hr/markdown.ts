import type { Localized } from "../../types";
import type { markdown as source } from "../en/markdown";

export const markdown: Localized<typeof source> = {
  source: "Izvor: {url}",
  contact: {
    title: "Kontakt",
    startFree: "Započnite besplatno (30-dnevno besplatno probno razdoblje, bez kreditne kartice): {url}",
    contactSales: "Kontaktirajte prodaju: {url}",
    email: "E-pošta: {email}",
    trustpilot: "Recenzije na Trustpilotu: {url}",
  },
  pages: {
    home: {
      title: "Checkgrow: growth marketing izvorno temeljen na UI-ju",
      description:
        "Go-to-market pokretač koji upoznaje vaš proizvod, kupce, tržište i kanale: jedan mozak tvrtke za strategiju, sadržaj, kampanje, prodajne uvide i izvještavanje.",
    },
    sales: {
      title: "Checkgrow Sales",
      description:
        "UI Sales Brain za go-to-market timove: liste rangirane prema ICP-u, odobrena prospekcija na LinkedInu glasom svakog predstavnika, razvrstani odgovori i jedna prodajna povijest koju uprava može pratiti.",
    },
    faq: {
      title: "Checkgrow česta pitanja",
      description:
        "Odgovori o Checkgrowu: platforma, kako upoznaje vašu tvrtku, integracije i UI modeli, prospekcija na LinkedInu, cijene i paketi te sigurnost podataka i GDPR.",
    },
    pricing: { title: "Checkgrow cijene" },
    features: {
      title: "Checkgrow značajke",
      description:
        "Svaka značajka platforme u tri koraka: Centar znanja, Uvidi, Kampanje, Creative Studio, Sadržaj, Društvene mreže, Konkurenti, Prodaja i UI asistent.",
    },
    useCases: {
      title: "Checkgrow slučajevi upotrebe",
      description: "Kako marketinški timovi uz Checkgrow vode marketinške operacije, UI koji poznaje brend i izvještavanje za upravu.",
    },
    stories: {
      title: "Checkgrow priče o uspjehu u growth marketingu",
      description: "Kako stvarni timovi rastu uz Checkgrow: više rezervacija, više leadova i niži trošak po kupnji, a uz svaku brojku stoje datum i potvrda klijenta.",
    },
    news: {
      title: "Checkgrow novosti",
      description: "Praktični tutorijali i sigurnosne obavijesti iz Checkgrowa.",
    },
  },
  pricing: {
    intro:
      "Četiri paketa, od jednog brenda do growth tima i platforme izgrađene oko vaše organizacije. Cijene su bez PDV-a; godišnjom naplatom štedite 10 %. Growth Credits mogu se dopuniti u bilo kojem trenutku, u svakom paketu.",
    plansTitle: "Paketi",
    customPricing: "cijena po dogovoru",
    perMonth: "{amount} mjesečno",
    billedAnnually: "Uz godišnju naplatu: {monthly} mjesečno ({yearly} godišnje).",
    service: "Usluga: {title}.",
    roles: "Uloge: {roles}.",
    getStarted: "Početak: {cta} ({url}). {note}.",
    replacesTitle: "Što Checkgrow zamjenjuje",
    replacesIntro:
      "Uobičajeni skup alata za rast obuhvaća jedanaest pretplata, oko {total} mjesečno prije dodatnih korisnika i prekoračenja. Alati trećih strana primjeri su kategorija po uobičajenim cijenama iz cjenika.",
    table: {
      categoryHeading: "Kategorija",
      tools: "Uobičajeni alati",
      price: "Uobičajena cijena",
      inCheckgrow: "U Checkgrowu",
      perMonth: "{amount}/mj.",
    },
    questionsTitle: "Pitanja o cijenama",
  },
  home: {
    intro:
      "Go-to-market pokretač koji upoznaje vaš proizvod, kupce, tržište i kanale. Rast ne bi smio ovisiti o tome tko je u prostoriji. Checkgrow sve što vaša tvrtka zna drži u jednom jedinom operativnom sustavu koji uči, napreduje i radi za svaki tim. Znanje pretvara u kupce i prepoznatljivost.",
    positioning:
      "Pozicioniranje: growth marketing izvorno temeljen na UI-ju. Stvoren za CMO-e, enterprise marketinške timove, marketinške i prodajne operacije, growth i analitičke timove te osnivače. Radi s modelima OpenAI, Google Gemini, Anthropic Claude i Perplexity, bez vezivanja uz model. Ocjena 4,4 (Odlično) na Trustpilotu na temelju 12 recenzija.",
    problemTitle: "Problem: svaki marketinški alat kreće od nule",
    problemBody:
      "Pet alata znači pet puta objašnjavati svoje poslovanje, a zatim opet za svaku novu kampanju, novog zaposlenika i UI prompt. Ništa se ne prenosi dalje. Ništa ne pamti što je zaista uspjelo. Ne bi vam trebao analitičar podataka da biste pročitali vlastiti lijevak.",
    shiftTitle: "Što se mijenja s Checkgrowom",
    whyTitle: "Zašto Checkgrow: nije još jedan UI alat",
    featuresTitle: "Značajke u praksi",
    everyFeature: "Svaka značajka, korak po korak: {link}",
    featuresLink: "Značajke",
    customersTitle: "Što kažu korisnici",
    caseStudies: "Studije slučaja korisnika: {link}",
    successStoriesLink: "Priče o uspjehu",
    useCasesTitle: "Slučajevi upotrebe",
    integrationsTitle: "Integracije",
    whoTitle: "Za koga je",
    who: [
      "Osnivači i CMO-i: smjer zadajete jednom. Brend, ponudu i ciljnog kupca definirate samo jednom; sve što nastaje dalje ostaje u skladu s porukom.",
      "Marketinške i prodajne operacije: izvedba stvarnom brzinom. Specijalizirani agenti izrađuju sadržaj, oglase, poruke za prospekciju i kreative koji već poznaju vaš proizvod, publiku i ton.",
      "Growth i analitika: zatvorite krug. Vidite što je konvertiralo i zašto, s rangiranim popravcima koji idu u sljedeću kampanju kao praćeni zadaci.",
      "Velike tvrtke: prilagođeni UI sustavi koji pokreću rast, uključujući rješenja na vlastitoj infrastrukturi i razvijena po mjeri, prilagođena vašim alatima, sigurnosnim zahtjevima i suverenitetu nad podacima.",
    ],
    pricingTitle: "Cijene",
    custom: "po dogovoru",
    perMonth: "{amount}/mj.",
    fullPlans: "Svi detalji paketa: {link}",
    pricingLink: "Cijene",
    faqTitle: "Česta pitanja",
    everyQuestion: "Sva pitanja, po temama: {link}",
    faqLink: "Česta pitanja",
  },
  sales: {
    startFree: "Započnite besplatno (30-dnevno besplatno probno razdoblje): {url}. Kontaktirajte prodaju: {sales}",
    modulesTitle: "Tri modula, jedan Sales Brain",
    whyTitle: "Zašto Checkgrow Sales",
    whyBody:
      "Većina alata šalje poruke. Checkgrow gradi vaš prodajni mozak: svaki razgovor postaje znanje tvrtke, vlastiti skup podataka o tome na što vaši kupci reagiraju, u vašem vlasništvu i sve vrjedniji sa svakim predstavnikom.",
    enterpriseTitle: "Stvoreno za enterprise go-to-market",
    faqTitle: "Česta pitanja",
  },
  faq: {
    intro: "Sve što timovi pitaju o Checkgrowu: platforma, mozak tvrtke, integracije i UI modeli, prodajna prospekcija, cijene i sigurnost.",
  },
  features: {
    intro: "Svaka Checkgrow značajka u tri koraka. Sve značajke crpe iz jednog Centra znanja, pa svaka već poznaje vaš brend, proizvode i kupce.",
  },
  useCases: {
    intro:
      "Poslovi koje marketinški timovi povjeravaju Checkgrowu, od početka do kraja: problem, četiri koraka u platformi, ishod i iskrena česta pitanja koja govore i što Checkgrow ne radi.",
  },
  useCase: {
    meta: "Slučaj upotrebe: {feature}. Ažurirano {date}.",
    inShortTitle: "Ukratko",
    builtFor: "Namijenjeno za: {audiences}. {worksWithLabel}: {tools}.",
    problemTitle: "Problem: {title}",
    howTitle: "Kako to funkcionira u Checkgrowu",
    outcomeTitle: "Ishod",
    proofTitle: "Dokazi od korisnika",
    faqTitle: "Česta pitanja",
    relatedTitle: "Povezani slučajevi upotrebe",
  },
  stories: {
    intro: "Stvarni timovi, stvarne brojke: kako tvrtke uz Checkgrow planiraju, pokreću i mjere svoj rast. Uz svaku brojku stoje datum i potvrda klijenta.",
    storiesTitle: "Priče o uspjehu korisnika",
    testimonialsTitle: "Što kažu korisnici",
  },
  news: {
    intro: "Praktični tutorijali i sigurnosne obavijesti iz Checkgrowa.",
  },
  story: {
    meta: "Priča o uspjehu · {kicker} · Objavljeno {date}",
    takeawaysTitle: "Ključni zaključci",
    aboutTitle: "O tvrtki {company}",
    featuresUsed: "Korištene značajke Checkgrowa: {features}.",
    faqTitle: "Česta pitanja",
  },
  tutorial: {
    meta: "Tutorijal · {category} · Objavljeno {date}",
    beforeYouStart: "Prije nego što počnete:",
    videosTitle: "Videozapisi",
    stepsTitle: "Korak po korak",
    takeawayTitle: "Zaključak",
  },
  security: {
    meta: "Sigurnosna obavijest · Objavljeno {date}",
    disclaimer: "Temelji se na internom pregledu i dokazima o izdanjima; nije potvrda neovisnog penetracijskog testiranja ni certifikat o usklađenosti.",
  },
  llms: {
    intro:
      "Checkgrow je growth marketing platforma izvorno temeljena na UI-ju: go-to-market pokretač koji upoznaje vaš proizvod, kupce, tržište i kanale. Jedan mozak tvrtke, strukturiran za marketing i rast, hrani strategiju, sadržaj, kampanje, prodajne uvide i izvještavanje, a svaki se rezultat vraća u njega. Paketi od {from} mjesečno.",
    facts: [
      "Namijenjen CMO-ima, enterprise marketinškim timovima, marketinškim i prodajnim operacijama, growth timovima, agencijama i osnivačima.",
      "Paketi: Business 499 €/mj. (1 brend, 3 člana tima, 5.000 Growth Credits mjesečno, prodajni modul kao dodatak 149 €/mj.), Agency 997 €/mj. (neograničen broj brendova i tvrtki klijenata, 5 članova tima, 10.000 Growth Credits mjesečno, prodajni modul kao dodatak 149 €/mj.), Growth 4.997 €/mj. (posvećeni growth tim, neograničen broj članova tima, 50.000 Growth Credits mjesečno, prodajni modul uključen, do 3 oglasna računa), Enterprise po dogovoru (white-label, vlastiti hosting). Cijene su bez PDV-a.",
      "Integrira GA4, Google Ads, Meta Ads, Instagram, LinkedIn, X, HubSpot, Zoho CRM, GoHighLevel, Notion, n8n i webhookove; radi s modelima OpenAI, Google Gemini, Anthropic Claude i Perplexity, bez vezivanja uz model.",
      "Korisnici su vlasnici svojih podataka; velike tvrtke mogu Checkgrow hostati same radi suvereniteta nad podacima.",
      "Svaka poveznica u nastavku vodi na markdown: svaka je stranica dostupna na svom URL-u s nastavkom .md ({homeMd} za početnu stranicu) ili zahtjevom stranice uz Accept: text/markdown.",
    ],
    keyPagesTitle: "Ključne stranice",
    useCasesTitle: "Slučajevi upotrebe",
    successStoriesTitle: "Priče o uspjehu",
    tutorialsTitle: "Tutorijali i sigurnost",
    optionalTitle: "Neobavezno",
    fullContent: "Cijeli sadržaj stranice u jednoj datoteci",
    fullContentNote: "sve gore navedene stranice u markdownu.",
    startFree: "Započnite besplatno (30-dnevno besplatno probno razdoblje)",
    contactSales: "Kontaktirajte prodaju",
    sitemap: "Karta stranice",
    languagesTitle: "Jezici",
    languagesIntro: "Cijela stranica, uključujući ove markdown verzije, dostupna je i na ovim jezicima:",
  },
};
