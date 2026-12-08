import type { Localized } from "../../types";
import type { pricing as source } from "../en/pricing";

export const pricing: Localized<typeof source> = {
  "meta": {
    "title": "Checkgrow cijene | Paketi za brendove, agencije i growth timove",
    "description": "Business: 499 €/mj. Agency: 997 €/mj. Growth: 4.997 €/mj. Enterprise: cijena po dogovoru. Uštedite 10 % uz godišnju naplatu. Cijene su bez PDV-a."
  },
  "breadcrumb": {
    "home": "Početna",
    "pricing": "Cijene"
  },
  "section": {
    "eyebrow": "Cijene",
    "title": "Platforma, brendovi ili cijeli tim.",
    "intro": "Svaki paket radi na istom mozgu tvrtke. Odaberite jedan brend, sve brendove ili naše stručnjake koji s vama vode rast.",
    "optionsLabel": "Opcije cijena",
    "billingLabel": "Učestalost naplate",
    "monthly": "Mjesečno",
    "yearly": "Godišnje",
    "save": "Uštedite {percent} %"
  },
  "currencyMenu": {
    "label": "Valuta prikaza",
    "trigger": "Valuta prikaza: {name} ({code})",
    "names": { EUR: "euro", CHF: "švicarski franak", USD: "američki dolar", BRL: "brazilski real" },
  },
  "card": {
    "custom": "Po dogovoru",
    "perMonth": "/mj.",
    "tailored": "Ugovor po mjeri",
    "billedMonthly": "Mjesečna naplata, bez PDV-a",
    "monthlyEstimate": "Mjesečna procjena · naplata u EUR",
    "perYearVat": "{price} godišnje, bez PDV-a",
    "perYearEstimate": "{price} godišnje · naplata u EUR",
    "specialistRoles": {
      "one": "{n} specijalist na vašim računima",
      "other": "{n} specijalista na vašim računima"
    }
  },
  "specLabels": [
    "Brendovi",
    "Growth Credits",
    "Korisnička mjesta",
    "Upravljani računi"
  ],
  "plans": {
    "business": {
      "name": "Business",
      "audience": "Za jedan brend",
      "description": "Cijela platforma za jedan brend i tim od najviše 3 člana.",
      "cta": "Započnite besplatno",
      "ctaNote": "30 dana besplatno · Bez kreditne kartice",
      "specs": [
        {
          "value": "1 brend"
        },
        {
          "value": "5.000 / mj.",
          "note": "Prijenos do 1.000 neiskorištenih GC"
        },
        {
          "value": "3 člana tima"
        },
        {
          "value": "Samostalno korištenje"
        }
      ],
      "service": {
        "title": "Centar za pomoć i podrška putem chata",
        "body": "Vodiči, tutorijali i naš tim na chatu kad vam zatreba pomoć."
      },
      "inheritance": "Cijela platforma",
      "includes": [
        "Mozak tvrtke u Centru znanja",
        "Marketinški modul",
        "Creative Studio i UI asistent",
        "Uvidi, lijevak i pametno izvještavanje",
        "GA4, Meta, Google Ads i LinkedIn",
        "Tvrtke i Leadovi",
        "Prodajni modul kao dodatak: +149 € mjesečno"
      ]
    },
    "agency": {
      "name": "Agency",
      "audience": "Za agencije i timove s više brendova",
      "description": "Svaki brend i klijent u vlastitom radnom prostoru, a naš tim uz vas.",
      "cta": "Započnite besplatno",
      "ctaNote": "30 dana besplatno · Bez kreditne kartice",
      "specs": [
        {
          "value": "Neograničeno",
          "note": "Brendovi i tvrtke klijenata"
        },
        {
          "value": "10.000 / mj.",
          "note": "Prijenos do 2.000 neiskorištenih GC"
        },
        {
          "value": "5 članova tima"
        },
        {
          "value": "Samostalno korištenje"
        }
      ],
      "service": {
        "title": "1 sat mjesečno s našim growth timom",
        "body": "Mjesečni customer success sastanak na kojem pregledavamo rezultate i planiramo sljedeći potez."
      },
      "inheritance": "Sve iz paketa Business, plus",
      "includes": [
        "Više brendova: neograničen broj brendova klijenata",
        "Zaseban mozak tvrtke za svaki brend",
        "Prebacivanje između radnih prostora klijenata",
        "Mjesečni growth sastanak s našim timom"
      ]
    },
    "growth": {
      "name": "Growth",
      "audience": "Uključuje vaš growth tim",
      "description": "Naši stručnjaci vode vaše oglase, izvještaje i daljnje korake, zajedno s vašim timom.",
      "featured": "Radimo zajedno",
      "cta": "Započnite besplatno",
      "ctaNote": "30 dana besplatno · Bez kreditne kartice",
      "specs": [
        {
          "value": "Neograničeno",
          "note": "Brendovi i tvrtke klijenata"
        },
        {
          "value": "50.000 / mj.",
          "note": "Prijenos do 10.000 neiskorištenih GC"
        },
        {
          "value": "Neograničeno"
        },
        {
          "value": "Do 3",
          "note": "Dodatni računi naplaćuju se zasebno"
        }
      ],
      "service": {
        "title": "Posvećeni growth tim"
      },
      "inheritance": "Sve iz paketa Agency, plus",
      "includes": [
        "Prodajni modul uključen",
        "Osobni voditelj klijenta",
        "Upravljanje oglasima: izrada, pokretanje i optimizacija",
        "Izvještaji o rezultatima za svaki račun",
        "Customer success za sve vaše račune"
      ]
    },
    "enterprise": {
      "name": "Enterprise",
      "audience": "Prilagođeno vašoj organizaciji",
      "description": "Vaša platforma za rast, na vašoj infrastrukturi, pod vašim brendom.",
      "cta": "Kontaktirajte prodaju",
      "ctaNote": "Dogovorite razgovor s našim timom",
      "specs": [
        {
          "value": "Neograničeno"
        },
        {
          "value": "Po dogovoru"
        },
        {
          "value": "Neograničeno"
        },
        {
          "value": "Po dogovoru"
        }
      ],
      "service": {
        "title": "Tim po mjeri za vaše rješenje",
        "body": "Inženjeri i growth stručnjaci posvećeni vašem uvođenju."
      },
      "inheritance": "Sve iz paketa Growth, plus",
      "includes": [
        "Razvoj i integracije po mjeri",
        "White-label platforma pod vašim brendom",
        "Vlastita infrastruktura i suverenitet nad podacima",
        "Napredne provjere sigurnosti i usklađenosti",
        "Dugoročni ugovori"
      ]
    }
  },
  "growthTeam": [
    {
      "initials": "AM",
      "role": "Voditelj klijenta"
    },
    {
      "initials": "AD",
      "role": "Upravljanje oglasima"
    },
    {
      "initials": "CR",
      "role": "Kreativna produkcija"
    },
    {
      "initials": "CS",
      "role": "Customer success"
    }
  ],
  "topUp": "Trebate više Growth Credits? Dopunite ih u bilo kojem trenutku, u svakom paketu.",
  "notes": {
    "estimates": "Procjene su zaokružene na cijele brojeve, bez decimala. Naplata u EUR. Cijene su bez PDV-a.",
    "loading": "Učitavamo tečajeve. Cijene u EUR su spremne.",
    "error": "Preračunavanje valute trenutačno nije dostupno. Prikazujemo EUR.",
    "retry": "Ponovno učitaj tečajeve",
    "ratesLink": "referentni tečajevi ESB-a",
    "ratesAfter": "putem Frankfurtera · {date} · Ažurira se svakog radnog dana."
  },
  "compare": {
    "eyebrow": "Usporedite cijeli skup alata",
    "title": "Pogledajte sve što Checkgrow zamjenjuje.",
    "body": "Usporedite Checkgrow s 11 pretplata, prijava i nepovezanih tijekova rada kojima uobičajeni growth tim danas upravlja.",
    "button": "Usporedite naše cijene"
  },
  "comparison": {
    "eyebrow": "Potpuna usporedba",
    "title": "Jedna platforma naspram uobičajenog skupa alata za rast.",
    "intro": "Više od cijene: jedan mozak tvrtke stvoren za rast umjesto razbacanih datoteka i promptova, tim koji uči marketing dok radi i mogućnost vlastitog hostinga radi suvereniteta nad podacima.",
    "close": "Zatvori usporedbu cijena",
    "swipe": "Povucite vodoravno kako biste usporedili sve stupce.",
    "function": "Funkcija",
    "stack": "Uobičajeni alati",
    "stackNote": "11 alata · 11 prijava",
    "checkgrow": "Checkgrow",
    "checkgrowNote": "1 platforma · 1 kontekst",
    "perMonth": "{price}/mj.",
    "included": "uključeno",
    "fullStack": "Uobičajeni puni skup alata",
    "fullStackNote": "Prije dodatnih korisnika, prekoračenja i vremena utrošenog na spajanje svih alata.",
    "from": "Od {price}/mj.",
    "checkgrowBody": "Jedan operativni sustav, jedan izvor istine i jedan račun.",
    "footnote": "Alati trećih strana primjeri su kategorija. Cijene su uobičajene mjesečne cijene iz cjenika za usporedive pakete. Procjene u valuti {currency} zaokružene su na cijele brojeve; Checkgrow se i dalje naplaćuje u EUR.",
    "rows": {
      "brandKnowledge": {
        "cat": "Brend i znanje",
        "tools": "Notion ili Frontify",
        "toolNote": "Smjernice žive u dokumentu koji nitko ne otvara",
        "cg": "Centar znanja + Osnove brenda",
        "cgNote": "Mozak tvrtke stvoren za rast, a ne datoteke i promptovi u chatu"
      },
      "aiContent": {
        "cat": "UI sadržaj",
        "tools": "Jasper ili Copy.ai",
        "toolNote": "Za svaki prompt iznova mu objašnjavate posao",
        "cg": "UI agenti (40+) + UI asistent",
        "cgNote": "Već poznaje vaš proizvod, ton i publiku"
      },
      "campaignOps": {
        "cat": "Vođenje kampanja",
        "tools": "CoSchedule ili Monday",
        "toolNote": "Briefovi stoje odvojeno od samog posla",
        "cg": "Kampanje + kreative",
        "cgNote": "Brief, kreativa i praćenje na jednom mjestu"
      },
      "socialMedia": {
        "cat": "Društvene mreže",
        "tools": "Hootsuite ili Sprout Social",
        "toolNote": "Pokazuje količinu, a ne prave razgovore",
        "cg": "Društvene mreže + praćenje sadržaja",
        "cgNote": "Usklađeno s vašim kupovnim personama"
      },
      "competitiveIntel": {
        "cat": "Analiza konkurencije",
        "tools": "Semrush ili Similarweb",
        "toolNote": "Još jedna prijava, još jedan kvartalni izvještaj",
        "cg": "Konkurenti",
        "cgNote": "Oglasne aktivnosti uživo i UI analiza praznina"
      },
      "prospecting": {
        "cat": "Prospekcija",
        "tools": "Apollo.io ili ZoomInfo",
        "toolNote": "Izvoz u tablicu koja brzo zastari",
        "cg": "Tvrtke",
        "cgNote": "Ocjena usklađenosti, kupovni signali, donositelji odluka"
      },
      "conversion": {
        "cat": "Konverzija",
        "tools": "Hotjar, VWO ili CRO agencija",
        "toolNote": "PDF s nalazima jednom po kvartalu",
        "cg": "Analiza web stranice",
        "cgNote": "Ocijenjeno, s rangiranim popravkom za svaki nalaz"
      },
      "analytics": {
        "cat": "Analitika",
        "tools": "Databox ili Mixpanel",
        "toolNote": "Nadzorne ploče koje i dalje morate tumačiti",
        "cg": "Uvidi + pametno izvještavanje",
        "cgNote": "Nalazi jasnim jezikom, najveći pad istaknut"
      },
      "tracking": {
        "cat": "Praćenje",
        "tools": "Cookiebot ili OneTrust",
        "toolNote": "Provjerava se tek kad se podaci pokvare",
        "cg": "Praćenje na poslužitelju",
        "cgNote": "Tijek privola, oznake i kolačići provjereni uživo"
      },
      "workTracking": {
        "cat": "Praćenje zadataka",
        "tools": "Asana ili ClickUp",
        "toolNote": "Mjesto gdje dobre ideje padaju u zaborav",
        "cg": "Zadaci + ciljevi",
        "cgNote": "Zadaci nastaju izravno iz nalaza i razgovora"
      },
      "creativeDirection": {
        "cat": "Kreativni smjer",
        "tools": "Canva ili Figma",
        "toolNote": "Izvan duha brenda čim dizajner skrene pogled",
        "cg": "Sustav dizajna + moodboard",
        "cgNote": "Mockupi u duhu brenda iz vaših spremljenih pravila brenda"
      }
    }
  },
  "page": {
    "faqTitle": "Nekoliko stvari koje vrijedi znati.",
    "faqIntro": "Birate između paketa? U demu možemo zajedno proći vaše brendove, tim i prioritete rasta.",
    "helpChoose": "Pomozite mi odabrati paket",
    "diligenceTitle": "Provodite dubinsku provjeru?",
    "diligenceBody": "Pročitajte našu javnu sigurnosnu obavijest ili s našim timom razgovarajte o privatnoj infrastrukturi.",
    "securityLink": "Pročitajte sigurnosnu obavijest"
  },
  "proof": {
    "eyebrow": "Rad iza brojki",
    "title": "Stvarni timovi. Dokumentirani rezultati.",
    "explore": "Istražite priče korisnika",
    "readStory": "Pročitajte priču tvrtke {company}",
    "disclaimer": "Rezultati korisnika odražavaju pojedinačne suradnje i prikazana razdoblja. Nisu jamstvo budućih rezultata. U svakoj priči pročitajte pristup, način mjerenja i kontekst."
  }
};
