import type { Localized } from "../../types";
import type { features as source } from "../en/features";

export const features: Localized<typeof source> = {
  "meta": {
    "title": "Checkgrow značajke | UI marketinška platforma, značajku po značajku",
    "description": "Pogledajte svaku Checkgrow značajku na djelu: Centar znanja, Uvidi, Kampanje, Creative Studio, Sadržaj, Društvene mreže, Konkurenti, Prodaja i UI asistent.",
    "imageAlt": "Checkgrow značajke: UI growth marketing na jednoj platformi"
  },
  "breadcrumb": {
    "home": "Početna",
    "features": "Značajke"
  },
  "page": {
    "schemaName": "Checkgrow značajke",
    "title": "Značajke",
    "intro": "Svaka Checkgrow značajka crpi iz istog mozga tvrtke. Pogledajte svaku na djelu u tri koraka, od znanja i istraživanja do kampanja, kreativa i prodaje.",
    "indexTitle": "Sve značajke",
    "ctaTitle": "Jedna platforma. Sve značajke povezane.",
    "ctaBody": "Razgovarajte s nama i pokrenite cijeli sustav, uz onboarding našeg tima za postavljanje vašeg Centra znanja.",
    "bookDemo": "Razgovarajte s nama",
    "explore": "Istražite Novosti i tutorijale"
  },
  "home": {
    "eyebrow": "U praksi",
    "title": "Kako izgleda jedan tjedan u Checkgrowu.",
    "intro": "Šest značajki, jedan zajednički mozak. Pogledajte kako svaka radi u tri koraka, utemeljena na vašem znanju i povezana sa sljedećom.",
    "seeAll": "Pogledajte sve značajke",
    "count": "{n} značajki, od Sadržaja i Društvenih mreža do Prodaje."
  },
  "story": {
    "more": "Više o značajki {name}"
  },
  "stage": {
    "status": "{name}, korak {step} od {total}: {caption}",
    "single": "{name}: {caption}",
    "roleDescription": "animirani pregled proizvoda",
    "play": "Pokreni pregled: {name}",
    "pause": "Pauziraj pregled: {name}",
    "tabs": "{name} u {total} koraka"
  },
  "items": {
    "knowledge-centre": {
      "name": "Centar znanja",
      "title": "Objasnite poslovanje jednom. I nikad više.",
      "scenario": "Povežite Google Drive, Notion, Slack i svoju web stranicu, a Checkgrow ih pretvara u strukturirano marketinško znanje.",
      "body": "ICP-ovi, kupovne persone, proizvodi, glas brenda i SEO ključne riječi nalaze se na jednom mjestu iz kojeg svaka značajka automatski čita. Kad se nešto promijeni, recite to običnim riječima: UI izradi nacrt izmjene, a vi je odobrite.",
      "points": [
        "Vaši alati sinkronizirani u jednu bazu znanja spremnu za marketing",
        "ICP-ovi, kupovne persone i proizvodi strukturirani, a ne zakopani u datotekama",
        "Ažurirajte ga razgovorom: UI izradi nacrt, vi odobrite"
      ],
      "steps": [
        {
          "label": "Povežite svoje alate",
          "caption": "Google Drive, Notion, Slack i vaša web stranica sinkroniziraju se u Centar znanja."
        },
        {
          "label": "Strukturirajte ono što je važno",
          "caption": "Kupovna persona s bolnim točkama, motivacijama i prigovorima, koju koriste kampanje i prodaja."
        },
        {
          "label": "Ažurirajte razgovorom",
          "caption": "Novi paket opisan u chatu postaje četiri izmjene znanja spremne za odobrenje."
        }
      ]
    },
    "insights": {
      "name": "Uvidi",
      "title": "Postavite pitanje. Dobijte izvještaj.",
      "scenario": "Growth lead pita kako su plaćeni kanali išli prošlog tjedna, a GA4, Google Ads, Meta i LinkedIn odgovaraju zajedno.",
      "body": "Uvidi povezuju vaše analitičke i oglasne račune putem integracija i MCP-a, u nekoliko minuta prate vaše događaje i raspoređuju ih po lijevku. Bez izrade nadzornih ploča i bez spajanja tablica: samo brojke i ono što znače.",
      "points": [
        "GA4, Google Ads, Meta i LinkedIn Ads u jednom odgovoru",
        "Pametni izvještaji sa zaključkom UI-ja na temelju kojeg možete djelovati",
        "Događaji praćeni u nekoliko minuta i raspoređeni u TOFU, MOFU i BOFU"
      ],
      "steps": [
        {
          "label": "Pitajte sve svoje podatke",
          "caption": "Jedno pitanje istodobno pretražuje Analytics, Google Ads, Meta Ads i LinkedIn Ads."
        },
        {
          "label": "Pročitajte pametni izvještaj",
          "caption": "Potrošnja, CTR, CPA i konverzije s trendom i zaključkom UI-ja."
        },
        {
          "label": "Pogledajte cijeli lijevak",
          "caption": "Praćeni događaji grupirani u TOFU, MOFU i BOFU, razvrstani pomoću UI-ja."
        }
      ]
    },
    "campaigns": {
      "name": "Kampanje",
      "title": "Od strategije do KPI-jeva, na jednom mjestu.",
      "scenario": "Marketinški stručnjak planira kvartalno lansiranje: cilj, personu, raspodjelu budžeta i ciljne KPI-jeve u jednoj kampanji.",
      "body": "Kampanje na LinkedInu, Meti i Googleu stoje jedna uz drugu s potrošnjom, CPA-om i konverzijama uživo, pa se strategija i rezultati nikad ne razilaze. Kreatorima i UTM poveznicama upravlja se na istom mjestu, a izvještaji o njima stižu u Uvide.",
      "points": [
        "Raspodjela budžeta i ciljni KPI-jevi postavljeni iz strategije",
        "Rezultati svih kanala uživo u jednoj tablici",
        "Kreatori, naknade i UTM poveznice praćeni unutar kampanje"
      ],
      "steps": [
        {
          "label": "Postavite strategiju i KPI-jeve",
          "caption": "Razdoblje, raspodjela budžeta po kanalima i ciljni KPI-jevi naspram rezultata uživo."
        },
        {
          "label": "Upravljajte svim kanalima",
          "caption": "Kampanje na LinkedInu, Meti, Googleu i s kreatorima u jednoj tablici."
        },
        {
          "label": "Dodajte kreatore i UTM-ove",
          "caption": "Dodani kreator s naknadom, isporukama i automatski generiranom poveznicom za praćenje."
        }
      ]
    },
    "creative-studio": {
      "name": "Creative Studio",
      "title": "Kreative koje već poznaju vaš brend.",
      "scenario": "Zatražite tri LinkedIn oglasa i odaberite iz čega UI crpi: optimizacije kampanja, oglasi konkurenata, vaša knjižnica ili tržišni trendovi.",
      "body": "Creative Studio generira varijante iz vašeg brand kita, persona i podataka o kampanjama uživo, s UI modelom koji vi odaberete. Kad oglas podbaci, objašnjava zašto i predlaže optimiziranu verziju.",
      "points": [
        "Kontekst iz cijelog mozga: kampanje, konkurenti, trendovi i knjižnica",
        "UI model po vašem izboru za svako generiranje",
        "Preporuke za optimizaciju iz rezultata kampanja uživo"
      ],
      "steps": [
        {
          "label": "Brief iz mozga",
          "caption": "Brief od jednog retka s dodanim kontekstom kampanje, konkurenata i brenda."
        },
        {
          "label": "Usporedite varijante",
          "caption": "Tri varijante oglasa u duhu brenda, svaka s predviđenim CTR-om."
        },
        {
          "label": "Optimizirajte ono što podbacuje",
          "caption": "Preporuke iz podataka uživo pretvaraju slab oglas u snažniji."
        }
      ]
    },
    "content": {
      "name": "Sadržaj",
      "title": "Znajte što sljedeće objaviti.",
      "scenario": "Svakog jutra Perplexity i Gemini izdvajaju trendove u industriji, poteze konkurenata i istraživanja važna za vaše tržište.",
      "body": "Svaki prijedlog ocijenjen je prema relevantnosti za vaše ključne riječi i persone. U nekoliko klikova pretvorite ga u nacrt glasom vašeg brenda, a zatim ga pošaljite ravno u Društvene mreže.",
      "points": [
        "Dnevni izbor iz industrije, konkurencije i istraživanja korisnika",
        "Ideje za sadržaj koje preporučuju Perplexity i Gemini",
        "Nacrti glasom vašeg brenda, spremni za zakazivanje"
      ],
      "steps": [
        {
          "label": "Pročitajte današnji izbor",
          "caption": "Trendovi s vašeg tržišta, ocijenjeni prema relevantnosti i spremni za preradu."
        },
        {
          "label": "Odaberite preporuku",
          "caption": "Ideja za sadržaj s razlogom zašto je važna baš sada i najboljim formatom."
        },
        {
          "label": "Nacrt vašim glasom",
          "caption": "Objava za LinkedIn napisana glasom vašeg brenda, spremna za zakazivanje."
        }
      ]
    },
    "social-media": {
      "name": "Društvene mreže",
      "title": "Pogledajte gdje stojite, a zatim djelujte.",
      "scenario": "Vaš Instagram i LinkedIn rangirani naspram praćenih konkurenata, s angažmanom u usporedbi s medijanom kategorije.",
      "body": "UI objašnjava što predvodnici rade drukčije, ocjenjuje kreatore prema vašem ICP-u i piše nacrte odgovora na komentare glasom vašeg brenda, sve povezano s vašim kampanjama i znanjem.",
      "points": [
        "Poredak i rast u usporedbi s konkurentima",
        "Influenceri pronađeni i ocijenjeni prema vašem ICP-u",
        "Odgovore na komentare piše UI, a odobravate vi"
      ],
      "steps": [
        {
          "label": "Usporedite svoje kanale",
          "caption": "Vaš poredak, angažman i rast u usporedbi s praćenim konkurentima."
        },
        {
          "label": "Napravite uži izbor influencera",
          "caption": "Kreatori ocijenjeni prema vašem ICP-u, vođeni kroz jednostavan tijek."
        },
        {
          "label": "Odgovorite uz UI",
          "caption": "Odgovor na komentar glasom vašeg brenda, čeka vaše odobrenje."
        }
      ]
    },
    "competitors": {
      "name": "Konkurenti",
      "title": "Svaki potez konkurencije, u trenutku kad se dogodi.",
      "scenario": "Promjene cijena, novi oglasi, preuređene web stranice, lansiranja i zapošljavanja: automatski praćeni i sažeti na jednoj vremenskoj crti.",
      "body": "Pregledajte aktivne LinkedIn i Meta oglase svakog konkurenta, pratite njihove cijene i broj zaposlenih kroz vrijeme i pošaljite bilo koji oglas ravno u Creative Studio kao referencu.",
      "points": [
        "Aktivni LinkedIn i Meta oglasi u jednoj knjižnici",
        "Promjene web stranice, cijena, lansiranja i tima automatski označene",
        "Oglasi konkurenata postaju reference za vaše kreative"
      ],
      "steps": [
        {
          "label": "Pogledajte što se promijenilo",
          "caption": "Vremenska crta cijena, oglasa, web stranica, lansiranja i zapošljavanja konkurenata."
        },
        {
          "label": "Pregledajte njihove aktivne oglase",
          "caption": "Oglasi konkurenata uživo s formatom, statusom i procjenom dosega."
        },
        {
          "label": "Otvorite cijeli profil",
          "caption": "Oglasi, cijene, zaposlenici i lansiranja proizvoda jednog konkurenta."
        }
      ]
    },
    "sales": {
      "name": "Prodaja",
      "title": "Prospekcija koja zna što se događa.",
      "scenario": "Prije nego što predstavnik napiše ijednu riječ, Checkgrow je već proučio tvrtku: usklađenost s ICP-om, nedavne objave na LinkedInu, aktivne oglase i rupe u praćenju.",
      "body": "Vaš prodajni mozak iz tog konteksta piše personalizirane komentare i poruke. Ništa se ne šalje bez odobrenja, a svaki topli kontakt bilježi se na jednoj vremenskoj crti.",
      "points": [
        "Sažeci tvrtki s usklađenošću s ICP-om i najboljim sljedećim potezom",
        "Personalizirane poruke utemeljene na stvarnim signalima",
        "Ljudsko odobrenje prije slanja bilo čega"
      ],
      "steps": [
        {
          "label": "Pročitajte sažetak tvrtke",
          "caption": "Usklađenost s ICP-om, aktivnost na LinkedInu i najbolji sljedeći potez za jednu tvrtku."
        },
        {
          "label": "Odobrite poruku",
          "caption": "Personalizirana poruka, kontekst koji je koristila i vaše odobrenje."
        },
        {
          "label": "Pratite svaki kontakt",
          "caption": "Komentari, poruke i odgovori na jednoj vremenskoj crti prospekcije."
        }
      ]
    },
    "ai-assistant": {
      "name": "UI asistent",
      "title": "Jedan chat za sve što Checkgrow zna.",
      "scenario": "Pitajte što vas je naučila posljednja kampanja, a asistent za odgovor čita Kampanje, Uvide i Konkurente.",
      "body": "Za svako pitanje odaberite Claude, GPT, Gemini ili Perplexity; svaki model čita isto znanje i iste podatke. Zatim djelujte izravno iz odgovora: izradite nacrt sljedeće kampanje, generirajte kreative ili spremite pouku u svoje znanje.",
      "points": [
        "Više modela: Claude, GPT, Gemini i Perplexity",
        "Odgovori utemeljeni na vašem znanju, kampanjama i podacima",
        "Djelujte u svim značajkama bez napuštanja chata"
      ],
      "steps": [
        {
          "label": "Pitajte bilo što",
          "caption": "Pitanje o vašem poslovanju, s povezanim kanalima nadohvat ruke."
        },
        {
          "label": "Odaberite bilo koji model",
          "caption": "Claude, GPT, Gemini ili Perplexity, svi čitaju isti mozak tvrtke."
        },
        {
          "label": "Djelujte u svim značajkama",
          "caption": "Odgovor koji citira Uvide, Kampanje i Konkurente, sa sljedećim koracima."
        }
      ]
    }
  }
};
