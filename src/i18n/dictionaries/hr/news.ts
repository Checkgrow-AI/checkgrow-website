import type { Localized } from "../../types";
import type { news as source } from "../en/news";

export const news: Localized<typeof source> = {
  listing: {
    meta: {
      title: "Checkgrow novosti | Priče o uspjehu, tutorijali i sigurnosne obavijesti",
      description: "Priče o uspjehu, praktični tutorijali i sigurnosne obavijesti iz Checkgrowa. Pogledajte kako timovi rastu uz platformu i koji tijekovi rada stoje iza toga.",
    },
    name: "Checkgrow novosti",
    heading: "Novosti",
    introLead: "Zavirite u Checkgrow.",
    introBody: "Praktični vodiči, napredak platforme i rad iza vašeg radnog prostora.",
    filterLabel: "Filtriraj novosti po kategoriji",
    count: { one: "Broj članaka: {n}", other: "Broj članaka: {n}" },
  },
  article: {
    metaTitle: "{title} | Checkgrow novosti",
    breadcrumbLabel: "Navigacijski put",
    breadcrumbHome: "Početna",
    breadcrumbNews: "Novosti",
    allNews: "Sve novosti",
    allStories: "Sve priče o uspjehu",
    byline: "Piše Checkgrow · {detail}",
    guidedVideos: { one: "{n} videovodič", other: "{n} videovodiča" },
    securityByline: "Sigurnosna obavijest",
    contentsLabel: "Na ovoj stranici",
    faqLink: "Česta pitanja",
    bookDemo: "Razgovarajte s nama",
  },
  tutorial: {
    contents: { shortVideo: "Kratki vodič", steps: "Korak po korak", fullVideo: "Cijeli vodič" },
    beforeYouBegin: "Prije nego što počnete.",
    stepsTitle: "Tijek rada, korak po korak",
    recordingNote: "Snimljeno u radnom prostoru tvrtke Drooms. Vaši zasloni mogu izgledati malo drukčije kako se Checkgrow razvija.",
    takeawayTitle: "Nadogradite ono što ste naučili",
  },
  video: {
    captionsLabel: "Engleski (automatski generirano)",
    unsupported: "Vaš preglednik ne podržava ugrađeni video. Upotrijebite poveznicu na video u nastavku.",
    play: "Pokreni {title}",
    playVideo: "Pokreni video",
    error: { before: "Reprodukcija se nije mogla pokrenuti. Pokušajte s kontrolama playera ili ", link: "otvorite video izravno", after: "." },
    watch: "Pogledaj {title}",
  },
  story: {
    takeaways: "Ključni zaključci",
    about: "O tvrtki {name}",
    featuresUsed: "Korištene značajke Checkgrowa",
    labelSeparator: ": ",
    faq: "Česta pitanja",
  },
  categoryLabels: {
    all: "Sve novosti",
    "success-stories": "Priče o uspjehu",
    tutorials: "Tutorijali",
    "security-releases": "Sigurnosne obavijesti",
  },
  readLink: {
    "success-stories": "Pročitajte priču o uspjehu",
    tutorials: "Pogledajte tutorijal",
    "security-releases": "Pročitajte sigurnosnu obavijest",
  },
  security: {
    title: "Jača zaštita za vaš povezani radni prostor",
    description: "Listopadska sigurnosna obavijest o pristupu računima, podacima tvrtke, povezanim vjerodajnicama i provjerama iza naših nedavnih izdanja platforme.",
    intro: "Vaš radni prostor povezuje znanje tvrtke, datoteke i poslovne alate. Ova obavijest objašnjava sigurnosne kontrole koje smo pojačali u nedavnim izdanjima, čemu svaka služi i na kojim se dokazima temelji.",
    summary: {
      title: "Ova obavijest ukratko",
      publishedLabel: "Objavljeno",
      items: [
        { label: "Obuhvaćeno razdoblje izdanja", value: "Od 28. rujna do 1. listopada 2026." },
        { label: "Osnova dokaza", value: "Interni sigurnosni pregled, ciljana testiranja u probnom okruženju i zapisi o produkcijskim izdanjima" },
        { label: "Svrha", value: "Javni pregled za korisnike i za sigurnosne provjere u okviru dokaza koncepta (POC)" },
      ],
    },
    contents: { scope: "Opseg procjene", review: "Vaša sigurnosna provjera" },
    scope: {
      title: "Što obuhvaća ovaj sažetak procjene",
      items: [
        { label: "Autor i dokazi.", detail: "Ovo je sažetak koji je izradio Checkgrow o internom sigurnosnom radu, ciljanim testiranjima i zapisima o produkcijskim izdanjima, ažuran za gore navedeno razdoblje." },
        { label: "Opseg procjene.", detail: "Temeljna procjena obuhvatila je probno okruženje 28. rujna 2026. Ispitane su odabrane kontrole; penetracijsko testiranje produkcije nije bilo u njezinu opsegu." },
        { label: "Granice jamstva.", detail: "Ovo nije neovisno izvješće o penetracijskom testiranju, potvrda treće strane ni certifikat o usklađenosti. Ne potvrđuje certifikaciju SOC 2 ni HIPAA i ne jamči da je uklonjena svaka ranjivost." },
        { label: "Odgovorno otkrivanje.", detail: "Ovaj pregled opisuje uvedene zaštite bez otkrivanja detaljnih nalaza, interne konfiguracije ili operativnih informacija." },
      ],
    },
    contact: {
      title: "Planirate sigurnosnu provjeru ili POC?",
      body: "Podijelite svoj kontrolni popis za uvođenje i razinu jamstva koja je potrebna vašoj organizaciji. Naš tim može pojasniti kontrole važne za vaš slučaj upotrebe i razgovarati o opsegu i dostupnosti popratnih dokaza. Ako vam je potrebna neovisna procjena, zamolite nas da taj zahtjev zasebno potvrdimo.",
      link: "Razgovarajmo o vašim sigurnosnim zahtjevima",
    },
    sections: [
      {
        id: "account-access", title: "Autentifikacija i kontrole sesija", shortTitle: "Pristup računu",
        introduction: "Zaštita računa objedinjuje provjeru identiteta, pravila tvrtke i kontrolu nad aktivnim sesijama.",
        changes: [
          { label: "MFA putem aplikacije za autentifikaciju", detail: "Vremenski ograničene jednokratne lozinke (TOTP) dodaju drugi korak provjere pri prijavi, uz kodove za oporavak računa." },
          { label: "Pravila tvrtke koja provodi poslužitelj", detail: "Administratori mogu zahtijevati MFA za svoju tvrtku. Zaštićene radnje provjeravaju potrebnu razinu autentifikacije na poslužitelju, a ne samo u sučelju." },
          { label: "Stroža provjera lozinki", detail: "Lozinke moraju imati najmanje 12 znakova, uključujući velika i mala slova, brojke i posebne znakove." },
        ],
        table: {
          caption: "Kontrole sesija uključene u ova izdanja",
          columns: ["Kontrola", "Što radi"],
          rows: [
            ["Odjava sa svih uređaja", "Korisniku omogućuje da opozove svoje sesije na svim uređajima."],
            ["Odlazak člana", "Opoziva sesije kad se član ukloni."],
            ["Ograničenja sesija tvrtke", "Tvrtki omogućuje postavljanje ograničenja sesija, uz kratkotrajne pristupne tokene i bolje upravljanje obnavljanjem sesija."],
          ],
        },
        note: "MFA je dostupan i tvrtke ga mogu konfigurirati. Nije automatski uključen u svakom radnom prostoru.",
      },
      {
        id: "company-data", title: "Autorizacija i izolacija podataka tvrtke", shortTitle: "Podaci tvrtke",
        introduction: "Prijava nije dovoljna za pristup resursima tvrtke. Pregledani putovi provjeravaju i ovlasti pozivatelja za odgovarajući radni prostor.",
        changes: [
          { label: "Provjeren identitet pozivatelja", detail: "Zaštićene radnje aplikacije autentificiraju pozivatelja prije provjere članstva u tvrtki i pristupa resursima." },
          { label: "Ovlasti ograničene na tvrtku", detail: "Kontrole pristupa na poslužitelju i na razini baze podataka ograničavaju pregledane resurse na ovlaštene korisnike u odgovarajućoj tvrtki." },
          { label: "Privatan pristup datotekama", detail: "Privici zadataka vezani su uz ovlasti za zadatak i tvrtku. Privremeni prijenosi agenata privatni su za korisnika koji ih je prenio." },
          { label: "Ograničene interne operacije", detail: "Pozadinske operacije imaju vlastite zahtjeve za pristup, umjesto da se oslanjaju na uobičajeni anonimni ili korisnički pristup." },
        ],
        note: "Ove promjene jačaju pregledane kontrole. Procjena je ispitala odabrane putove; nije bila iscrpan test svake operacije platforme.",
      },
      {
        id: "connected-services", title: "Šifriranje vjerodajnica i zaštita integracija", shortTitle: "Povezane usluge",
        introduction: "Povezanim uslugama za rad trebaju vjerodajnice. Ova izdanja jačaju način na koji se te vjerodajnice pohranjuju, izlažu i koriste.",
        changes: [
          { label: "Autentificirano šifriranje u mirovanju", detail: "AES-256-GCM štiti pohranjene vjerodajnice integracija obuhvaćene ovim izdanjem, uključujući Google Ads, Google Analytics, Metu, LinkedIn i Notion." },
          { label: "Manja izloženost u pregledniku", detail: "Osjetljive vjerodajnice za povezivanje ne pojavljuju se u uobičajenim odgovorima prema pregledniku. Tajne za webhookove koriste zaštićenu pohranu tajni." },
          { label: "Administratorska kontrola odredišta", detail: "Odredištima CRM webhookova upravlja se kontrolama dostupnima samo administratorima." },
          { label: "Provjera odlaznih adresa", detail: "Provjere odredišta potvrđuju razriješene adrese prije isporuke webhooka i pomažu da se zahtjevi ograniče na dopuštena vanjska odredišta." },
        ],
      },
      {
        id: "data-lifecycle", title: "Zadržavanje, brisanje i pohrana UI odgovora", shortTitle: "Životni ciklus podataka",
        introduction: "Zakazane provjere zadržavanja i brisanja jasnije određuju životni ciklus operativnih zapisa.",
        changes: [
          { label: "Zakazano čišćenje zapisnika", detail: "Periodični postupak brisanja primjenjuje razdoblja zadržavanja navedena u nastavku na obuhvaćene operativne zapise." },
          { label: "Uklanjanje identiteta pri brisanju računa", detail: "Pri brisanju računa iz zadržanih zapisnika aktivnosti uklanjaju se podaci koji identificiraju račun." },
          { label: "Dokaz o brisanju tvrtke", detail: "Brisanje tvrtke uključuje provjere, potvrdnu e-poruku i PDF potvrdu koju generira Checkgrow s opisom onoga što je uklonjeno." },
          { label: "Kontrola stanja odgovora kod pružatelja", detail: "Zahtjevi prema OpenAI Responses konfigurirani su tako da se stanje odgovora ne pohranjuje kod pružatelja." },
        ],
        table: {
          caption: "Zadržavanje operativnih zapisa obuhvaćenih ovom obaviješću",
          columns: ["Vrsta zapisa", "Razdoblje zadržavanja"],
          rows: [
            ["Zapisnici aktivnosti", "12 mjeseci, zatim zakazano brisanje."],
            ["Zapisnici pogrešaka", "12 mjeseci, zatim zakazano brisanje."],
            ["Zapisi o korištenju UI-ja", "24 mjeseca, zatim zakazano brisanje."],
          ],
        },
        note: "Ova razdoblja ne opisuju svaku kategoriju podataka korisnika. Postavka pružatelja nije tvrdnja o nultom zadržavanju u svim UI uslugama; njihovu obradu i dalje uređuju pravila pružatelja i primjenjivi ugovori. Ažurirali smo i Pravila privatnosti i Uvjete korištenja kako bi točnije opisivali našu praksu.",
      },
      {
        id: "ongoing-checks", title: "Ojačavanje aplikacije i sigurnosna provjera", shortTitle: "Stalne provjere",
        introduction: "Preventivne provjere u razvojnom procesu nadopunjuju ciljana testiranja i provjeru izdanja.",
        changes: [
          { label: "Praćenje ovisnosti i revizijske provjere", detail: "Automatizirane provjere prepoznaju poznata sigurnosna upozorenja za pakete i pomažu spriječiti sigurnosne regresije ovisnosti tijekom razvoja." },
          { label: "Statička sigurnosna analiza", detail: "Provjere izvornog koda traže sigurnosno relevantne obrasce prije objave promjena." },
          { label: "Sigurnosna zaglavlja preglednika", detail: "HSTS, ograničenja okvira, zaštita od MIME sniffinga, Referrer-Policy i Permissions-Policy jačaju način na koji preglednik postupa s odgovorima aplikacije." },
          { label: "Testiranje uloga i granica tvrtki", detail: "Procjena probnog okruženja koristila je pregled izvornog koda, automatiziranu analizu i ciljana testiranja s različitim korisničkim ulogama i radnim prostorima. Nalazi su usmjerili daljnje izmjene i regresijske provjere." },
          { label: "Provjera produkcijskih izdanja", detail: "Zapisi o izdanjima potvrđuju da su ovdje opisane promjene objavljene. Uspješna objava nije isto što i neovisno penetracijsko testiranje svakog produkcijskog puta." },
        ],
      },
    ],
  },
};
