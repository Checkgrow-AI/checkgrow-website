import type { Localized } from "../../types";
import type { useCases as source } from "../en/useCases";

/* Slučajevi upotrebe: /hr/use-cases i /hr/use-cases/<slug>. Slugovi priča,
   nazivi tvrtki i ikone integracija ostaju isti. */
export const useCases: Localized<typeof source> = {
  index: {
    meta: {
      title: "Slučajevi upotrebe Checkgrowa | Kako timovi vode marketing u Checkgrowu",
      description:
        "Pogledajte kako marketinški timovi u Checkgrowu planiraju i izvještavaju na jednom mjestu, pišu uz UI koji poznaje njihov brend i pokazuju upravi što marketing donosi.",
    },
    title: "Slučajevi upotrebe",
    intro:
      "Poslovi s kojima marketinški timovi dolaze u Checkgrow, prikazani od početka do kraja: problem, četiri koraka u platformi i što se za tim mijenja. Uključujući i ono što Checkgrow ne radi.",
    listTitle: "Svi slučajevi upotrebe",
    /* hrvatski ima tri oblika množine, a tip samo dva: oblik „other“ ne ovisi o broju */
    count: { one: "{n} slučaj upotrebe", other: "Slučajevi upotrebe: {n}" },
    builtFor: "Za koga: {audiences}",
    audienceSeparator: " · ",
    read: "Pročitajte slučaj upotrebe",
    schemaName: "Slučajevi upotrebe Checkgrowa",
  },
  page: {
    metaTitle: "{title} | Checkgrow",
    socialImageAlt: "{title} Prikaz proizvoda Checkgrow: {feature}.",
    breadcrumb: "Navigacijski put",
    back: "Svi slučajevi upotrebe",
    eyebrow: "Slučaj upotrebe · {feature}",
    builtFor: "Za koga",
    bookDemo: "Razgovarajte s nama",
    seeHow: "Pogledajte kako radi",
    onThisPage: "Na ovoj stranici",
    sections: {
      inShort: "Ukratko",
      problem: "Problem",
      howItWorks: "Kako radi",
      seeItWork: "Na djelu",
      whatYouGet: "Što dobivate",
      inPractice: "U praksi",
      faq: "Česta pitanja",
    },
    howTitle: "Četiri koraka, sve unutar Checkgrowa.",
    getTitle: "Što se mijenja za vaš tim.",
    practiceTitle: "Timovi koji to već rade.",
    readStory: "Pročitajte priču o uspjehu →",
    faqTitle: "Pitanja koja timovi postavljaju prije početka.",
    relatedLabel: "Srodni slučajevi upotrebe",
    relatedTitle: "Istražite dalje.",
    bandTitle: "Pogledajte što bi Checkgrow pokazao za vaše poslovanje.",
    updated: "Zadnje ažuriranje: {date}. Prikazi proizvoda ilustracije su Checkgrowa, a brojke su primjeri.",
  },
  breadcrumbs: {
    home: "Početna",
    useCases: "Slučajevi upotrebe",
  },
  items: {
    "marketing-operations": {
      feature: "Marketinške operacije",
      title: "Planirajte, pokrenite i pratite marketing s jednog mjesta.",
      metaTitle: "Marketinške operacije na jednom mjestu: planiranje, pokretanje i izvještavanje",
      description: "Planirajte kampanje, izradite kreative, rasporedite posao i pratite rezultate iz GA4, Meta Adsa i Google Adsa u jednom Checkgrow radnom prostoru. Pet alata više vam ne treba.",
      lede: "Checkgrow objedinjuje planiranje kampanja, kreative, raspored i izvještavanje u jednom radnom prostoru, povezanom s Google Analyticsom, Meta Adsom, Google Adsom, Instagramom i LinkedInom. Plan i rezultati stoje jedan uz drugi, pa nitko više ne slaže sliku iz izvoza svaki tjedan.",
      builtFor: ["Voditelji marketinga", "Growth timovi", "Agencije"],
      worksWithLabel: "Radi s",
      worksWith: [
        {
          name: "Google Analytics",
          icon: "/features/icons/google-analytics.svg",
        },
        {
          name: "Meta Ads",
          icon: "/features/icons/meta.webp",
        },
        {
          name: "Google Ads",
          icon: "/features/icons/google_ads_ai.svg",
        },
        {
          name: "Instagram",
          icon: "/features/icons/Instagram.svg",
        },
        {
          name: "LinkedIn",
          icon: "/features/icons/LinkedIN.svg",
        },
        {
          name: "Notion",
          icon: "/features/icons/notion_ai_integration.svg",
        },
        {
          name: "n8n i webhookovi",
        },
        {
          name: "Checkgrow MCP",
        },
      ],
      inShort: [
        "Planirajte kampanje, izradite kreative i rasporedite posao u jednom Checkgrow radnom prostoru.",
        "Povežite Google Analytics, Meta Ads, Google Ads, Instagram i LinkedIn i pratite rezultate uz plan.",
        "Vaši oglasi i dalje se prikazuju u Meti i Googleu; Checkgrow čita njihovu uspješnost umjesto da ih zamjenjuje.",
        "Kampanje, objave i zadaci dijele jedan kalendar, pa cijeli tim vidi što je aktivno, a što slijedi.",
      ],
      hero: {
        steps: [
          {
            label: "Kalendar",
            caption: "Kampanje, objave na društvenim mrežama i zadaci u jednom kalendaru.",
          },
          {
            label: "Kampanje",
            caption: "Svaka kampanja sa svojim kanalima, budžetom i kreativama.",
          },
          {
            label: "Integracije",
            caption: "Povezani Google Analytics, Meta Ads, Google Ads i Instagram.",
          },
        ],
      },
      problem: {
        title: "Pet alata, pet verzija istine.",
        body: "Brif je u dokumentu, oglasi u dva oglasna sučelja, plan u tablici, a rezultati u Google Analyticsu. Svako tjedno izvješće počinje izvozom, svaka odluka čeka da netko sve to spoji, a kad je slika napokon potpuna, već je zastarjela.",
        quote: {
          text: "Ima toliko alata, možda po jedan za svaku funkcionalnost koju vi radite, i takva je muka upravljati s 10, 15 alata. A ovdje je sve na jednom mjestu.",
          author: "Florian Mueller",
        },
      },
      steps: [
        {
          title: "Planirajte sve kampanje na jednom popisu",
          body: "Svaka kampanja sadrži svoju strategiju, kanale, budžet, razdoblje i kreative. Vidite ih sve na prvi pogled, aktivne ili pauzirane, a uz plan i potrošnju i rezultate svakog kanala.",
          tag: "Svaki kanal, po kampanji",
        },
        {
          title: "Izradite kreative unutar kampanje",
          body: "Kreative su u kampanji kojoj pripadaju, grupirane po kanalu i fazi lijevka, od prvog nacrta do odobrene verzije. Varijacije teksta, formati i jezici ostaju uz pravi oglas, a ne u tablici.",
          tag: "Grupirano po kanalu i fazi",
        },
        {
          title: "Sve u jednom kalendaru",
          body: "Kampanje, objave na društvenim mrežama i zadaci prikazani su zajedno, pa tim vidi što je aktivno i što dolazi bez zasebne tablice za planiranje. Premjestite objavu i svi vide novi datum.",
          tag: "Sve vrste posla u jednom prikazu",
        },
        {
          title: "Povežite alate koje već koristite",
          body: "Google Analytics, Meta Ads, Google Ads, Instagram i LinkedIn povezuju se u nekoliko klikova, a za sve ostalo tu su Notion, n8n, webhookovi i Checkgrow MCP. Vaši podaci ulaze, a ništa ne morate seliti iz alata kojima vjerujete.",
          tag: "Povezano u nekoliko klikova",
        },
      ],
      see: {
        title: "Počnite svaki dan s jednog zaslona.",
        body: "Pitajte Grow, UI asistenta, što se promijenilo preko noći ili otvorite izravno kampanje, uvide, konkurente ili Graf znanja. Svaki odgovor dolazi iz vašeg radnog prostora.",
        tag: "Jedno mjesto za početak",
      },
      outcomes: [
        {
          title: "Jedna slika vašeg marketinga",
          body: "Planovi, kreative, raspored i rezultati u jednom radnom prostoru umjesto u pet alata.",
        },
        {
          title: "Izvješća koja polaze od podataka uživo",
          body: "Uspješnost dolazi izravno iz povezanih računa, a ne iz izvoza od ovog tjedna.",
        },
        {
          title: "Cijeli tim na istoj valnoj duljini",
          body: "Zadaci, komentari i @spominjanja stoje uz kampanju kojoj pripadaju, pa se odluke nikad ne gube u chatu.",
        },
      ],
      testimonial: {
        text: "Sviđa mi se što je sve na jednom mjestu i što vam ne treba hrpa različitih aplikacija, jer je to trenutačno velika stvar u svijetu martecha.",
        author: "Abigail Markey, Markey Marketing Co",
      },
      proof: [
        {
          slug: "wespa-2028-leads-in-a-month",
          company: "WESPA",
          line: "Vodila je pet kampanja iz jednog radnog prostora i prikupila 2.028 leadova na jednom popisu.",
        },
        {
          slug: "barner-croatia-launch-purchases-up-160",
          company: "Barner",
          line: "Lansirao se u Hrvatskoj iz jednog radnog prostora: kupnje veće za 160,6 % u mjesec dana.",
        },
      ],
      faq: [
        {
          q: "Što je platforma za marketinške operacije?",
          a: "Platforma za marketinške operacije jedan je radni prostor u kojem tim planira kampanje, priprema kreative, raspoređuje posao i čita rezultate, umjesto da ih razbacuje po dokumentima, tablicama i oglasnim sučeljima. Checkgrow radi upravo to i povezuje se s Google Analyticsom, Meta Adsom, Google Adsom, Instagramom i LinkedInom, pa uspješnost stoji uz plan.",
        },
        {
          q: "S kojim se alatima Checkgrow povezuje?",
          a: "S Google Analyticsom 4, Meta Adsom, Google Adsom, Instagramom i LinkedInom, a za sve ostalo s Notionom, n8n-om i webhookovima. Checkgrow MCP omogućuje Claudeu, ChatGPT-ju i drugim UI aplikacijama da čitaju podatke iz vašeg radnog prostora. Slack, TikTok i Supabase navedeni su kao uskoro dostupni.",
        },
        {
          q: "Moramo li prestati koristiti Meta Ads Manager ili Google Ads?",
          a: "Ne. Vaši oglasi i dalje se prikazuju ondje gdje jesu. Checkgrow čita njihovu uspješnost i prikazuje je uz plan, pa kanale uspoređujete bez prebacivanja između alata.",
        },
        {
          q: "Objavljuje li Checkgrow oglase umjesto nas?",
          a: "Ne. Kampanje se planiraju, a kreative pripremaju u Checkgrowu, dok se sami oglasi prikazuju iz Meta Ads Managera i Google Adsa.",
        },
        {
          q: "Može li cijeli tim raditi u istom radnom prostoru?",
          a: "Da. Svi dijele jedan radni prostor sa zadacima, zaduženim osobama, komentarima i @spominjanjima, pa posao i odluke ostaju uz kampanju kojoj pripadaju.",
        },
        {
          q: "Zamjenjuje li Checkgrow naš CRM?",
          a: "Ne. Checkgrow nije CRM i zasad se ne sinkronizira s HubSpotom ni Salesforceom. Leadovi se prikupljaju u Checkgrowu, a webhookovi ili n8n mogu ih proslijediti u CRM koji koristite.",
        },
      ],
      keywords: [
        "platforma za marketinške operacije",
        "sve-u-jednom marketinški alat",
        "softver za planiranje kampanja",
        "marketinški kalendar",
        "marketinški radni prostor",
        "GA4, Meta Ads i Google Ads na jednom mjestu",
        "suradnja marketinškog tima",
        "Checkgrow",
      ],
    },
    "brand-knowledge-ai": {
      feature: "Centar znanja",
      title: "UI koji već poznaje vaš brend.",
      metaTitle: "UI marketing koji poznaje vaš brend: jedan izvor istine za sadržaj",
      description: "Spremite tvrtku, brend, proizvode i kupce jednom, u Checkgrowov Centar znanja. Svaka ideja za kampanju, objava i kreativa polazi odatle, vašim glasom.",
      lede: "Checkgrow čuva vašu tvrtku, brend, proizvode i kupce u jednom Centru znanja. Sve što piše za vas, od ideja za kampanje do objava i kreativa, polazi od tog izvora, pa već prvi nacrt zvuči kao vi, a ne kao svaki drugi UI alat.",
      builtFor: ["Voditelji marketinga", "Timovi za sadržaj", "Agencije s više brendova"],
      worksWithLabel: "Oslanja se na",
      worksWith: [
        {
          name: "Profil tvrtke",
        },
        {
          name: "Brend",
        },
        {
          name: "Proizvodi",
        },
        {
          name: "Kupovne persone",
        },
        {
          name: "ICP-ovi",
        },
        {
          name: "Slučajevi upotrebe",
        },
      ],
      inShort: [
        "Spremite znanje o tvrtki, brendu, proizvodima i kupcima jednom, u Centar znanja.",
        "Sve što Checkgrow napiše, od ideja za kampanje do objava i kreativa, polazi od tog znanja.",
        "Graf znanja pokazuje kako je vaše znanje povezano s kampanjama, konkurentima, web stranicom i leadovima.",
        "Nacrti čekaju vaše odobrenje, a svaka promjena znanja čuva se 30 dana.",
      ],
      hero: {
        steps: [
          {
            label: "Graf znanja",
            caption: "Znanje o tvrtki povezano s kampanjama, konkurentima i leadovima.",
          },
          {
            label: "Glas brenda",
            caption: "Ton komunikacije i poruka brenda koje prati svaki nacrt.",
          },
          {
            label: "Kupovna persona",
            caption: "Stvarni kupac, opisan jednom i korišten posvuda.",
          },
        ],
      },
      problem: {
        title: "Svaki prompt kreće od nule.",
        body: "Opći UI alati ne poznaju vaše pozicioniranje, vaše proizvode ni ljude kojima prodajete. Zato svaki prompt iznova objašnjava brend, svaki nacrt treba prepravljati, a glas sa svakim od njih odluta još malo. Što više ljudi koristi UI, to manje rezultat zvuči kao vi.",
        quote: {
          text: "Sviđa mi se ovo. Dakle, ovo je zapravo izvor istine koji gradite, a to je ključno. Apsolutno. Oduševljen sam.",
          author: "Salim Sayed, WCMO",
        },
      },
      steps: [
        {
          title: "Naučite Checkgrow svoje poslovanje, jednom",
          body: "Ispunite Profil tvrtke, Brend, Proizvode, Kupovne persone, ICP-ove i Slučajeve upotrebe ili prenesite datoteke i poveznice i pustite Checkgrow da izradi nacrte koje ćete pregledati. Ocjena potpunosti pokazuje što još nedostaje i što dodati sljedeće.",
          tag: "Potpunost na prvi pogled",
        },
        {
          title: "Zapišite svoj glas",
          body: "Ton komunikacije i poruka brenda nalaze se na jednom mjestu, s riječima koje koristite i onima koje izbjegavate, pa svaki sadržaj slijedi ista pravila, tko god ga zatražio.",
          tag: "Jedan glas za svaki nacrt",
        },
        {
          title: "Opišite ljude kojima prodajete",
          body: "Kupovne persone bilježe tko su, što im treba, što ih koči i kako odlučuju, pa se kampanje, objave i prodajne poruke obraćaju stvarnoj osobi.",
          tag: "Stvarni kupac, opisan jednom",
        },
        {
          title: "Pogledajte kako se sve povezuje",
          body: "Graf znanja povezuje znanje o tvrtki s vašim kampanjama, web stranicom, konkurentima i leadovima u jednom prikazu, pa su praznine i veze vidljive na prvi pogled.",
          tag: "Sve vodi do vaše tvrtke",
        },
      ],
      see: {
        title: "Nacrt vašim glasom, spreman za vaše odobrenje.",
        body: "Sadržaj stiže spreman za doradu. Zatražite izmjene u chatu pokraj njega, a spremljena verzija mijenja se tek kad ih odobrite. Ništa se ne objavljuje dok čovjek ne kaže „da“.",
        tag: "Promjene vrijede tek nakon odobrenja",
      },
      outcomes: [
        {
          title: "Prvi nacrti vašim glasom",
          body: "Sve što Checkgrow napiše polazi od vašeg brenda, proizvoda i kupaca, a ne od praznog prompta.",
        },
        {
          title: "Jedan izvor istine",
          body: "Ažurirajte pozicioniranje jednom i svaki sljedeći nacrt koristi novu verziju, za svakoga u timu.",
        },
        {
          title: "Potpuna kontrola",
          body: "Ništa se ne šalje bez odobrenja, a 30-dnevna povijest pokazuje svaku promjenu vašeg znanja.",
        },
      ],
      testimonial: {
        text: "Ono što vidim kao ključno jest da ima jednu središnju bazu podataka, izvor istine, a to je u konačnici jedna od najvažnijih stvari u cijeloj toj implementaciji UI-ja.",
        author: "Salim Sayed, WCMO",
      },
      proof: [
        {
          slug: "barner-croatia-launch-purchases-up-160",
          company: "Barner",
          line: "Najprije je izgradio mozak tvrtke, a zatim generirao 423 oglasne kreative vlastitim glasom.",
        },
        {
          slug: "cuixmala-first-campaign-us-27000-booking",
          company: "Cuixmala",
          line: "Opisala je 6 proizvoda, 4 persone i 3 ICP-a prije nego što su joj prve kampanje donijele više od 300.000 USD rezervacija.",
        },
      ],
      faq: [
        {
          q: "Što je baza znanja o brendu za UI?",
          a: "To je jedno strukturirano mjesto koje sadrži ono što vašu tvrtku čini posebnom, poput glasa brenda, proizvoda, kupovnih persona, profila idealnog kupca i slučajeva upotrebe, kako bi UI alati pisali iz vaših činjenica, a ne iz općenitih pretpostavki. U Checkgrowu je to Centar znanja i iz njega čita svaka UI značajka.",
        },
        {
          q: "Odakle dolazi znanje?",
          a: "Od vas. Ispunite odjeljke izravno ili prenesite datoteke i poveznice i pustite Checkgrow da izradi nacrte koje ćete pregledati i urediti prije nego što se išta spremi.",
        },
        {
          q: "Što ako se naše pozicioniranje promijeni?",
          a: "Ažurirajte ga jednom u Centru znanja i sve što Checkgrow napiše nakon toga koristi novu verziju. Povijest od 30 dana pokazuje što se promijenilo i kada.",
        },
        {
          q: "Hoće li se išta objaviti bez našeg odobrenja?",
          a: "Ne. Sadržaj čeka dok ga netko ne pošalje, a izmjene napravljene u chatu vrijede tek nakon što ih odobrite.",
        },
        {
          q: "Može li Checkgrow izrađivati videozapise?",
          a: "Još ne. Creative Studio je u beta fazi i izrađuje slike i tekstove. Generirane slike proizvoda pregledajte prije upotrebe jer se mogu razlikovati od stvarnog proizvoda.",
        },
        {
          q: "Može li agencija držati više brendova odvojeno?",
          a: "Da. Svaki radni prostor ima svoj Centar znanja, pa brend, proizvodi i kupci svakog klijenta ostaju odvojeni.",
        },
      ],
      keywords: [
        "AI koji poznaje vaš brend",
        "baza znanja o brendu",
        "glas brenda AI",
        "jedinstveni izvor istine za marketing",
        "kupovne persone AI",
        "AI sadržaj u glasu brenda",
        "graf znanja marketing",
        "Checkgrow",
      ],
    },
    "marketing-reporting": {
      feature: "Uvidi",
      title: "Pokažite upravi što marketing donosi.",
      metaTitle: "Marketinško izvješće za upravu: jedan lijevak iz GA4, Mete i Google Adsa",
      description: "Spojite Google Analytics, Meta Ads i Google Ads u jedan lijevak, usporedite svaki oglas po trošku po rezultatu i podijelite s upravom poveznicu na izvješće uživo.",
      lede: "Checkgrow spaja Google Analytics, Meta Ads i Google Ads u Uvidima: jedan lijevak od prvog posjeta do konverzije, trošak po rezultatu za svaki oglas i poveznica na izvješće uživo koju možete podijeliti s bilo kim. Uprava vidi iste brojke kao i vi, uvijek ažurne.",
      builtFor: ["CMO-ovi", "Voditelji rasta", "Osnivači"],
      worksWithLabel: "Izvještava iz",
      worksWith: [
        {
          name: "Google Analytics 4",
          icon: "/features/icons/google-analytics.svg",
        },
        {
          name: "Meta Ads",
          icon: "/features/icons/meta.webp",
        },
        {
          name: "Google Ads",
          icon: "/features/icons/google_ads_ai.svg",
        },
      ],
      inShort: [
        "Jedan lijevak od prvog posjeta do konverzije, kroz Google Analytics, Meta Ads i Google Ads.",
        "Usporedite svaki oglas po potrošnji i trošku po rezultatu, s pobjednicima rangiranima i objašnjenima.",
        "Pratite promet po izvoru i mediju uz UTM izvještaje, za bilo koji raspon datuma.",
        "Podijelite s upravom poveznicu na izvješće uživo umjesto mjesečne prezentacije.",
      ],
      hero: {
        steps: [
          {
            label: "Pobjednički oglasi",
            caption: "Oglasi s najviše konverzija, rangirani i objašnjeni.",
          },
          {
            label: "Lijevak",
            caption: "Svaki praćeni događaj na vrhu, u sredini ili na dnu lijevka.",
          },
          {
            label: "Pametno izvješće",
            caption: "Potrošnja, CTR, trošak po kliku i trošak po rezultatu, uz sažetak.",
          },
        ],
      },
      problem: {
        title: "Tri nadzorne ploče, tri različita odgovora.",
        body: "Google Analytics broji jedno, Meta drugo, Google Ads treće. Kad uprava pita što je marketing donio, za odgovor treba tjedan dana tablica, a i onda počinje rasprava čije su brojke točne.",
        quote: {
          text: "Jako mi se svidjelo praćenje od početka do kraja, jer mislim da se s tim muče mnoge organizacije. Mi samo koristimo tablice i sve je tako ručno.",
          author: "Abigail Markey, Markey Marketing Co",
        },
      },
      steps: [
        {
          title: "Jedan lijevak, od prvog posjeta do konverzije",
          body: "Uvidi razvrstavaju svaki praćeni događaj na vrh, sredinu i dno lijevka i pokazuju kako ljudi prelaze iz jedne faze u drugu, kroz sve vaše povezane izvore.",
          tag: "Gdje posjeti postaju konverzije",
        },
        {
          title: "Svaki oglas procijenjen po onome što stoji",
          body: "Pametno izvješće o oglašavanju prikazuje potrošnju, CTR, trošak po kliku i trošak po rezultatu za svaku kampanju, uz sažetak jednostavnim jezikom o tome što se promijenilo i zašto je to važno.",
          tag: "Trošak po kliku i po rezultatu",
        },
        {
          title: "Pobjednici, objašnjeni",
          body: "Pobjednički oglasi rangiraju oglase s najviše konverzija i pokazuju udio svakoga u potrošnji i u rezultatima, pa budžet ide za onim što djeluje. Jednim klikom generirate još jedan oglas nalik pobjedniku.",
          tag: "Udio u potrošnji prema udjelu u rezultatima",
        },
        {
          title: "Promet koji možete pratiti",
          body: "UTM izvještaji prikazuju sesije kroz vrijeme i odakle su došle, po izvoru, mediju i kampanji, za bilo koji raspon datuma koji odaberete.",
          tag: "Bilo koji raspon datuma",
        },
      ],
      see: {
        title: "Podijelite izvješće poveznicom, a ne prezentacijom.",
        body: "Svaki prikaz u Uvidima ima poveznicu na izvješće uživo, pa uprava, klijent ili investitor vide iste brojke kao i vi, uvijek ažurne, bez prijave i bez čekanja na mjesečni paket.",
        tag: "Poveznica uživo za upravu",
      },
      outcomes: [
        {
          title: "Jedan lijevak",
          body: "Od prvog posjeta do konverzije, u jednom prikazu kroz sve vaše povezane izvore.",
        },
        {
          title: "Oglasi koji opravdavaju svoj budžet",
          body: "Trošak po rezultatu i udio u konverzijama za svaki oglas, s rangiranim pobjednicima.",
        },
        {
          title: "Izvješća koja uprava može otvoriti",
          body: "Poveznica na izvješće uživo umjesto mjesečne prezentacije, uvijek s aktualnim brojkama.",
        },
      ],
      testimonial: {
        text: "Sviđa mi se što se temelji na događajima. Usmjereno je na događaje, a ne na metrike. To je stvarno, stvarno korisno.",
        author: "Sophia Ahrel",
      },
      proof: [
        {
          slug: "boont-30x-cheaper-meta-purchases",
          company: "Boont",
          line: "Uvidi su pronašli 294 plaćanja na web stranici koja Meta nije vidjela, a zatim rangirali novi pobjednički oglas.",
        },
        {
          slug: "wespa-2028-leads-in-a-month",
          company: "WESPA",
          line: "Pratila je svoj lijevak kroz sve kanale: konvertiralo je 26,8 % angažiranih posjetitelja.",
        },
      ],
      faq: [
        {
          q: "Kako upravi izvijestiti o ROI-ju marketinga?",
          a: "Spojite analitiku i oglasne platforme u jedan prikaz, izvijestite o lijevku od prvog posjeta do konverzije i o trošku po rezultatu svake kampanje te ga podijelite kao poveznicu uživo, a ne kao statičnu prezentaciju. Checkgrow Uvidi to rade s Google Analyticsom, Meta Adsom i Google Adsom.",
        },
        {
          q: "Koji izvori podataka pune Uvide?",
          a: "Google Analytics 4, Meta Ads i Google Ads. LinkedIn Ads naveden je kao uskoro dostupan.",
        },
        {
          q: "Mogu li podijeliti izvješće s nekim tko ne koristi Checkgrow?",
          a: "Da. Svaki prikaz u Uvidima ima poveznicu na izvješće uživo koju možete poslati bilo kome i koja uvijek prikazuje aktualne brojke.",
        },
        {
          q: "Mogu li odabrati raspon datuma?",
          a: "Da. Svaki prikaz u Uvidima ima raspon datuma, a brojke se prilagođavaju odabiru.",
        },
        {
          q: "Zašto se brojke iz Mete ne podudaraju s Google Analyticsom?",
          a: "Svaka platforma broji konverzije na svoj način. Uvidi ih prikazuju jednu uz drugu, pa ih možete usporediti bez zbrajanja podataka koji mjere različite događaje.",
        },
        {
          q: "Radi li Checkgrow atribuciju s više dodirnih točaka?",
          a: "Ne. Izvještava o onome što mjeri svaka platforma i pokazuje odakle dolazi vaš promet, ali ne gradi model atribucije s više dodirnih točaka (multi-touch).",
        },
      ],
      keywords: [
        "marketinško izvješće za upravu",
        "izvješće o ROI-ju marketinga",
        "GA4, Meta Ads i Google Ads nadzorna ploča",
        "trošak po rezultatu",
        "najuspješniji oglasi",
        "UTM izvještavanje",
        "marketinško izvješće uživo",
        "Checkgrow Uvidi",
      ],
    },
  },
};
