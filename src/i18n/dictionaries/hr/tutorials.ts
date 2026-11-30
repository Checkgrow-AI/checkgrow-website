import type { Localized } from "../../types";
import type { tutorials as source } from "../en/tutorials";

export const tutorials: Localized<typeof source> = {
  items: [
    {
      slug: "sales-outreach",
      title: "Od istraživanja tvrtki do prospekcije na LinkedInu",
      description: "Naučite kako pronaći relevantne tvrtke, prepoznati donositelje odluka i pripremiti personaliziranu prospekciju uz prodajne alate Checkgrowa.",
      category: "Sales",
      publishedAt: "2026-10-01",
      cover: "/tutorials/sales-outreach/cover.webp",
      introduction: "Dobra prospekcija počinje prije prve poruke. U ovom tutorijalu pratite stvarni tijek rada u radnom prostoru tvrtke Drooms: iskoristite znanje svoje tvrtke da pronađete relevantne tvrtke, dodijelite ih svom timu i oblikujete poruke prema ljudima do kojih želite doći.",
      prerequisites: "Pregledajte profile idealnih kupaca u Centru znanja i povežite LinkedIn račun svakog prodajnog predstavnika u Integracijama.",
      steps: [
        {
          id: "define-your-audience",
          title: "Počnite od prave publike",
          body: "Otvorite profile idealnih kupaca (ICP-ove) u Centru znanja. Provjerite industrije, regije, veličinu tvrtki i ciljne nazive radnih mjesta. Ti podaci određuju koje tvrtke i donositelje odluka Checkgrow traži, pa ih postavite kako treba prije nego što izradite listu.",
        },
        {
          id: "find-and-track",
          title: "Pronađite i pratite relevantne tvrtke",
          body: "U Metama otvorite Pretraži i odaberite ICP. Pregledajte podatke o tvrtki, web stranicu i LinkedIn profil, zatim označite tvrtke koje želite i odaberite Prati. Na listi praćenih tvrtki filtrirajte tvrtke i otvorite istraživanje i donositelje odluka pojedine tvrtke.",
        },
        {
          id: "assign-your-team",
          title: "Svakom predstavniku zadajte fokus",
          body: "U Kontrolnom centru postavite automatsku dodjelu po industriji i regiji. Otvorite praćenu tvrtku i pregledajte njezine donositelje odluka. Ako neka uloga nedostaje, prilagodite pozicije i upotrijebite Pronađi osobe. Vaši predstavnici zatim mogu raditi na dodijeljenim metama u Prospekciji.",
        },
        {
          id: "teach-the-brain",
          title: "Naučite Brain kako komunicirate",
          body: "Otvorite profil predstavnika u Prospekciji. Dodajte korisne pouke i primjere uspješnih razgovora, a zatim postavite osobnost, jezik i stil. Isprobajte komentare, prve poruke i follow-upove u Igralištu za poruke. To su probni nacrti: uređujte ih i dajte povratne informacije kako biste Brainu pokazali što zvuči kako treba.",
        },
        {
          id: "review-outreach",
          title: "Pregledajte prospekciju prije slanja",
          body: "Provjerite ograničenja povezivanja, postavke tople prospekcije i pravila odobravanja. Snimka prikazuje slijed od zahtjeva za povezivanje preko komentara na relevantnu objavu do poruke. Držite odobravanje uključenim dok usavršavate pristup. U redu za prospekciju uživo odobravanjem komentara ili poruke ona se šalje, za razliku od probnih nacrta u igralištu.",
        },
        {
          id: "daily-routine",
          title: "Neka pregled postane dio svakodnevice",
          body: "Vratite se u Prospekciju kako biste pregledali nacrte, uredili tekst ili dali povratne informacije kad poruka promaši. Provjerite aktivnost meta kako biste vidjeli što se dogodilo, a u pregledu Prodajnog tima pogledajte dodijeljene mete i aktivnost tima. Nastavite učiti Brain kako otkrivate što funkcionira za vašu publiku.",
        },
      ],
      videos: [
        {
          id: "quick-walkthrough",
          title: "Kratki vodič",
          description: "Pogledajte cijeli tijek na prvi pogled: ICP-ovi, praćenje tvrtki, Brain i vaš svakodnevni pregled prospekcije.",
          src: "/tutorials/sales-outreach/sales-overview.mp4",
          type: "video/mp4",
          poster: "/tutorials/sales-outreach/overview-poster.webp",
          captions: "/tutorials/sales-outreach/overview.en.vtt",
          durationSeconds: 396,
          width: 1280,
          height: 746,
        },
        {
          id: "full-walkthrough",
          title: "Cijeli vodič",
          description: "Pratite duže objašnjenje zaslon po zaslon, s više vremena za postavljanje, ciljanje i postavke prospekcije.",
          src: "/tutorials/sales-outreach/sales-full.webm",
          type: "video/webm",
          poster: "/tutorials/sales-outreach/full-poster.webp",
          captions: "/tutorials/sales-outreach/full.en.vtt",
          durationSeconds: 857,
          width: 1280,
          height: 746,
        },
      ],
      takeaway: "Publiku definirajte jednom, svakom predstavniku zadajte jasan fokus i pregledajte poruku prije slanja. Cilj je ponovljiv prodajni tijek rada utemeljen na znanju vaše tvrtke, a ne novi brief za svaki razgovor.",
    },
  ],
};
