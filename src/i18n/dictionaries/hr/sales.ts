import type { Localized } from "../../types";
import type { sales as source } from "../en/sales";

export const sales: Localized<typeof source> = {
  meta: {
    title: "Checkgrow Sales | UI Sales Brain za go-to-market timove",
    description:
      "Checkgrow Sales gradi UI Sales Brain iz vaših vlastitih razgovora: liste rangirane prema ICP-u, odobrena prospekcija na LinkedInu glasom svakog predstavnika, razvrstani odgovori i jedna povijest koju uprava može pratiti.",
  },
  nowrap: "go-to-market",
  hero: {
    eyebrow: "Checkgrow Sales",
    title: "Najbolji go-to-market timovi vode prodaju u Checkgrowu.",
    intro: "UI Sales Brain koji uči kako vaša tvrtka prodaje, ujednačava prospekciju svih predstavnika i čuva svaki razgovor u jednoj povijesti koju vaša uprava može pratiti.",
    bookDemo: "Razgovarajte s nama",
    seeHow: "Pogledajte kako radi",
  },
  film: {
    label: "Vodič kroz Checkgrow Sales",
    watchLabel: "Pogledajte vodič kroz Checkgrow Sales sa zvukom",
    watch: "Pogledajte sa zvukom",
    length: "3 min",
  },
  proof: {
    label: "Što kažu go-to-market lideri",
    quote: "„{quote}“",
    byline: "{role}, {company}",
  },
  overview: {
    eyebrow: "Jedan mozak za svakog predstavnika",
    title: "Pronađite prave tvrtke, pristupite im kako treba i budite bolji iz tjedna u tjedan.",
    intro:
      "Tri modula rade iz istog mozga tvrtke koji koristi i vaš marketing: vaših ICP-ova, persona, proizvoda i glasa. Svaki se rezultat vraća u njega.",
  },
  modules: [
    {
      id: "lists",
      name: "Liste",
      promise: "Znajte točno koga kontaktirati",
      title: "Vaše tržište, rangirano i raspodijeljeno.",
      intro: "Pretvorite profil idealnog kupca u rangiranu listu tvrtki, pronađite donositelje odluka u njima i svakoj tvrtki dodijelite točno jednog vlasnika.",
      functions: [
        {
          mockup: "lists-1",
          title: "Od ICP-a do rangirane liste",
          body: "Vaš ICP ispunjava pretragu. Tvrtke pristižu, ocijenjene prema usklađenosti i poredane od najbolje, a najbolje odlaze ravno na listu predstavnika u nekoliko sekundi.",
          screen: "ICP ispunjava pretragu tvrtki; odgovarajuće tvrtke ocjenjuju se prema usklađenosti s ICP-om, slažu od najbolje i dodaju na listu predstavnika.",
        },
        {
          mockup: "lists-2",
          title: "Prvo prava osoba",
          body: "Svaki kontakt uspoređuje se s vašim ICP-om, donositelji odluka rangiraju se, a Checkgrow objašnjava zašto je svaki od njih prvi, od ocjene leada do nedavne aktivnosti na LinkedInu.",
          screen: "Osobe u ciljnoj tvrtki uspoređuju se s ICP-om i rangiraju po prioritetu, uz signale koji objašnjavaju koga prvo kontaktirati.",
        },
        {
          mockup: "lists-3",
          title: "Liste koje se same raspoređuju",
          body: "Jednom postavite pravilo dodjele i nove odgovarajuće tvrtke stižu kod pravog predstavnika. Jedan vlasnik po tvrtki, bez duplikata, a kupci i tvrtke koje se ne smiju kontaktirati nikad ne ulaze u prospekciju.",
          screen: "Pravilo automatske dodjele usmjerava nove odgovarajuće tvrtke svakom predstavniku, dok su kupci i tvrtke koje se ne smiju kontaktirati blokirani.",
        },
      ],
    },
    {
      id: "outreach",
      name: "Prospekcija",
      promise: "Pristupite im kao vaš najbolji predstavnik",
      title: "Prospekcija koja zvuči istraženo, ljudskim tempom.",
      intro: "Svaki predstavnik djeluje sa svog LinkedIna, svojim glasom, a čovjek odobrava sve što se šalje. Odnosi počinju prije prodajne ponude i nijedan odgovor ne promakne.",
      functions: [
        {
          mockup: "outreach-1",
          title: "Zagrijte odnos prije ponude",
          body: "Grow piše iskren komentar na objavu potencijalnog kupca i objašnjava zašto je važan. Lajk, komentar, pozivnica, prihvaćeno: odnos počinje prije prve poruke.",
          screen: "Objava potencijalnog kupca na LinkedInu dobiva nacrt komentara, a zatim put ide od lajka preko komentara do prihvaćene pozivnice.",
        },
        {
          mockup: "outreach-2",
          title: "Odobrenje u nekoliko minuta",
          body: "Prve poruke stižu napisane glasom predstavnika, uz pravila Braina na kojima se svaka temelji. Predstavnici ih odobravaju jednu po jednu, a cijela se kampanja zakaže u nekoliko minuta umjesto sati.",
          screen: "Predstavnik odobrava prve poruke jednu po jednu, a svaka prikazuje pravila Sales Braina koja je koristila, dok ne bude zakazana 41 poruka.",
        },
        {
          mockup: "outreach-3",
          title: "Svaki odgovor pročitan i razvrstan",
          body: "Odgovori se čitaju i označavaju kao vrući, topli, mlaki ili hladni, s namjerom, od najtoplijih prema dolje. Vrući odgovori postaju sastanci, a jednostavni se rješavaju umjesto vas.",
          screen: "Dolazni odgovori na LinkedInu označeni su kao vrući, topli, mlaki ili hladni, poredani od najtoplijih, a vrući odgovor postaje sastanak.",
        },
      ],
    },
    {
      id: "sales-brain",
      name: "Sales Brain",
      promise: "Budite bolji sa svakim razgovorom",
      title: "Sales Brain koji pripada vašoj tvrtki.",
      intro: "Svaki odgovor, izmjena, komentar i uputa uče Brain kako vaša tvrtka prodaje. Znanje se nadograđuje u cijelom timu i ostaje s vama kad ljudi odu.",
      functions: [
        {
          mockup: "brain-1",
          title: "Vaše povratne informacije pišu sljedeću poruku",
          body: "Recite Brainu što nije valjalo, običnim riječima. On prepravi poruku, pretvori vaše povratne informacije u pravilo, a jednim klikom to pravilo dijelite sa svim predstavnicima.",
          screen: "Generička poruka dobiva povratne informacije, Sales Brain je prepravlja, a povratna informacija postaje pravilo podijeljeno sa svim predstavnicima.",
        },
        {
          mockup: "brain-2",
          title: "Uči iz svakog signala",
          body: "Odgovori, komentari, izmjene, odobrenja, upute i playbookovi slijevaju se u Brain. Svaki tjedan pokazuje što je naučio i odakle dolazi svako pravilo.",
          screen: "Odgovori, komentari, izmjene, odobrenja, upute i playbook slijevaju se u Sales Brain predstavnika, koji navodi pravila naučena ovaj tjedan i njihove izvore.",
        },
        {
          mockup: "brain-3",
          title: "Više odgovora svaki tjedan",
          body: "Kako Brain uči, ista prospekcija donosi više razgovora. Uprava vidi krivulju i pouke iza svakog njezina koraka.",
          screen: "Stopa odgovora predstavnika raste iz tjedna u tjedan, uz bilješke o tome što je Sales Brain naučio u svakom koraku.",
          note: "Ilustrativni podaci",
        },
      ],
    },
  ],
  functionsLabel: "Funkcije modula {module}",
  difference: {
    eyebrow: "Zašto Checkgrow Sales",
    title: "Većina alata šalje poruke. Checkgrow gradi vaš prodajni mozak.",
    intro:
      "Svaki razgovor postaje znanje tvrtke: vlastiti skup podataka o tome na što vaši kupci reagiraju, u vašem vlasništvu i sve vrjedniji sa svakim predstavnikom.",
  },
  pillars: [
    {
      title: "Dosljedno u svakom opsegu",
      body: "Svaki predstavnik radi prema istim odobrenim pravilima, glasu i playbooku, pa kvaliteta prospekcije više ne ovisi o tome tko šalje poruku.",
    },
    {
      title: "Vlastiti prodajni skup podataka",
      body: "Svaki razgovor, odgovor, izmjena i odluka postaju strukturirani podaci tvrtke. Brain ih pretače u način na koji vaša tvrtka prodaje.",
    },
    {
      title: "Vidljivo upravi",
      body: "Liste, odobrenja, odgovori i ono što je svaki Brain naučio nalaze se na jednom mjestu, pa voditelji prate rad bez traženja novosti.",
    },
    {
      title: "Povijest koja ostaje",
      body: "Cijela povijest prospekcije je centralizirana. Kad predstavnik ode, njegove tvrtke, razgovori i pouke ostaju u tvrtki.",
    },
  ],
  governance: {
    eyebrow: "Stvoreno za enterprise go-to-market",
    title: "Skalirajte prospekciju bez gubitka kontrole.",
    intro:
      "Uprava jednom postavlja pravila. Svaki predstavnik radi unutar njih, svaku radnju odobrava čovjek, a cijeli tim radi u jednom upravljanom sustavu.",
  },
  controls: [
    {
      icon: "approve",
      title: "Čovjek odobrava sve",
      body: "Brain predlaže komentare i poruke; ništa se ne objavljuje dok ga predstavnik ne odobri, uredi ili odbije.",
    },
    {
      icon: "pace",
      title: "Tempo pažljivog čovjeka",
      body: "Od 3 do 15 zahtjeva za povezivanje po predstavniku dnevno, radnim danom od 8:00 do 19:00, jedan komentar po kontaktu dnevno i gumb za hitno zaustavljanje.",
    },
    {
      icon: "linkedin",
      title: "Vlastiti LinkedIn svakog predstavnika",
      body: "Predstavnici povezuju vlastiti račun putem API-ja usklađenog s pravilima LinkedIna i mogu ga odspojiti u bilo kojem trenutku, čime se sva aktivnost odmah zaustavlja.",
    },
    {
      icon: "owner",
      title: "Jedan vlasnik po tvrtki",
      body: "Uvozi se provjeravaju u odnosu na sve predstavnike, dvije osobe nikad ne kontaktiraju istu osobu, a kupci i tvrtke koje se ne smiju kontaktirati zaštićeni su.",
    },
    {
      icon: "data",
      title: "Vaši podaci idu s vama",
      body: "Uvezite do 5.000 tvrtki ili osoba iz CSV-a ili Excela ili ih povucite iz HubSpota, Zoho CRM-a i GoHighLevela.",
    },
    {
      icon: "security",
      title: "Sigurnost za velike tvrtke",
      body: "Uloge i obvezna dvofaktorska autentifikacija, hosting u EU-u u AWS-ovu centru u Frankfurtu te šifriranje u prijenosu i u mirovanju.",
    },
  ],
  team: {
    eyebrow: "Tim iza Checkgrowa",
    title: "Stvorili su ga zaljubljenici u go-to-market.",
    body: [
      "Petnaest smo godina proveli na prvoj crti marketinga i prodaje: prije platforme bili smo agencija koja je za klijente vodila kampanje, prospekciju i prodajni lijevak, a mjerila nas je samo jedna stvar, rezultati.",
      "Checkgrow je način na koji smo tu opsesiju pretvorili u sustav. Svaki modul na ovoj stranici proizlazi iz problema koje smo najprije rješavali ručno, pa vaš tim dobiva metodu, a ne samo softver.",
    ],
    imageAlt: "Tim Checkgrowa za stolom za sastanke zajedno pregledava go-to-market rad jednog korisnika",
  },
  faqTitle: "Pitanja prodajnih lidera",
  allQuestions: "Sva pitanja",
  faq: [
    {
      q: "Što je Sales Brain?",
      a: "Sales Brain je UI koji piše poruke za prospekciju vaših predstavnika i uči kako vaša tvrtka prodaje. Čita znanje vaše tvrtke (ICP-ove, persone, proizvode i glas) i uči iz svakog odgovora, komentara, izmjene, odobrenja i upute. Ono što nauči postaje pravila koja vaš tim može vidjeti, pratiti do izvora i dijeliti sa svim predstavnicima.",
    },
    {
      q: "Po čemu se Checkgrow Sales razlikuje od alata za sales engagement?",
      a: "Alati za sekvence šalju predloške. Checkgrow gradi vlastiti Sales Brain iz vaših razgovora, pa prospekcija ostaje dosljedna kod svih predstavnika, poboljšava se sa svakim odgovorom i izmjenom, a cijela povijest ostaje centralizirana za upravu umjesto da je razbacana po sandučićima.",
    },
    {
      q: "Šalju li se poruke bez odobrenja?",
      a: "Ne. Brain predlaže komentare i poruke, a svaka čeka da je predstavnik odobri, uredi ili odbije. Odobrene stavke zatim se šalju ljudskim tempom, unutar dnevnih ograničenja.",
    },
    {
      q: "Kako prospekcija na LinkedInu ostaje sigurna?",
      a: "Prospekcija se odvija s vlastitog LinkedIn računa svakog predstavnika putem API-ja usklađenog s pravilima LinkedIna. Postavljate dnevno ograničenje od 3 do 15 zahtjeva za povezivanje, koji se šalju radnim danom od 8:00 do 19:00 u nasumičnim razmacima, uz jedan komentar po kontaktu dnevno i gumb za hitno zaustavljanje. Nijedna automatizacija nije bez rizika, zato se aktivnost drži duboko unutar uobičajenih profesionalnih obrazaca.",
    },
    {
      q: "Mogu li voditelji pratiti što radi svaki predstavnik?",
      a: "Da. Svaki predstavnik ima vlastiti radni prostor i Sales Brain, dok su liste, dodjele, odobrenja, odgovori i ono što je svaki Brain naučio centralizirani, pa uprava može pratiti rad i rezultate cijelog tima.",
    },
    {
      q: "Možemo li uvesti postojeće tvrtke i kontakte?",
      a: "Da. Uvezite CSV ili Excel datoteku s do 5.000 tvrtki ili osoba ili ih povucite iz HubSpota, Zoho CRM-a ili GoHighLevela. Svaki se uvoz provjerava u odnosu na vaše predstavnike kako bi svaka tvrtka imala jednog vlasnika, a i vaše postojeće veze na LinkedInu mogu postati lista.",
    },
    {
      q: "Što se događa s našim podacima kad predstavnik ode?",
      a: "Ostaju u tvrtki. Tvrtke, razgovori, odobrenja i pravila koja je Brain naučio centralizirani su u vašem radnom prostoru, a ne u nečijem osobnom sandučiću, pa sljedeći predstavnik kreće od cijele povijesti.",
    },
  ],
  cta: {
    title: "Prodaja koja se nadograđuje počinje ovdje.",
    body: "Pogledajte Checkgrow Sales na primjeru vlastitog ICP-a, tvrtki i glasa u demu od 30 minuta s našim timom.",
    bookDemo: "Razgovarajte s nama",
  },
  schema: {
    product: "Checkgrow Sales",
    videoName: "Vodič kroz Checkgrow Sales",
    videoDescription:
      "Vodič kroz Checkgrow Sales: LinkedIn prodajni lijevak tima od pozivnica do sastanaka, odgovori koje razvrstava Grow, nacrti napisani glasom svakog predstavnika za odobrenje i Sales Brain koji uči iz svakog razgovora.",
    home: "Početna",
    page: "Prodaja",
  },
};
