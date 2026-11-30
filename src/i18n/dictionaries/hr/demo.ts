import type { Localized } from "../../types";
import type { demo as source } from "../en/demo";

export const demo: Localized<typeof source> = {
  meta: {
    title: "Razgovarajte s nama | Checkgrow",
    description:
      "Rezervirajte Checkgrow demo od 30 minuta. Otiđite s onboardingom vaše tvrtke, besplatnom UI strategijom rasta i platformom spremnom za rad, uz istraživanje konkurencije, pregled web stranice i besplatno korisničko mjesto na 30 dana.",
    schemaName: "Razgovarajte s Checkgrowom",
  },
  page: {
    eyebrow: "Razgovarajte s nama",
    title: "Pogledajte svoj pokretač rasta na djelu za 30 minuta.",
    lead: "Sesija uživo na primjeru vaše tvrtke, konkurenata i web stranice. Odlazite s postavljenim Checkgrowom i jasnim planom sljedećih koraka.",
    perksLabel: "Što dobivate u demu",
    callResults: [
      "30 minuta dubinske analize rezultata",
      "Trenutačni onboarding, besplatna UI strategija",
      "Odlazite spremni za rad",
    ],
    reassurance: "Bez kreditne kartice · Vaši podaci ostaju vaši",
    platformTitle: "Uz Checkgrow dobivate i",
    platformPerks: [
      {
        title: "Cjelovita analiza konkurencije",
        body: "Istraženi kanali, poruke i kampanje vaših konkurenata.",
      },
      {
        title: "Pregled web stranice i tijeka konverzije",
        body: "Gdje posjetitelji odustaju i što prvo popraviti.",
      },
      {
        title: "Besplatno korisničko mjesto na 30 dana",
        body: "Isprobajte sve sa svojim timom. Bez kreditne kartice.",
      },
    ],
  },
  founders: {
    title: "Razgovarajte s osnivačima",
    body: "Otvaramo posebna mjesta za privatni onboarding.",
    alt: "{name}, suosnivač Checkgrowa",
  },
  form: {
    stepOf: "Korak {n} od {total} · {name}",
    phases: {
      questions: "Prilagodite svoj demo",
      time: "Rezervirajte razgovor",
    },
    phaseLength: {
      questions: "30 s",
      time: "{n} min",
    },
    intro: {
      questions:
        "Vaši odgovori pripremaju vaš onboarding: prije razgovora pripremamo analizu konkurencije, pregled web stranice i UI strategiju.",
      time: "Odaberite termin koji vam najviše odgovara. Pozivnica i poveznica za videopoziv odmah stižu e-poštom.",
    },
    continue: "Nastavi",
    back: "Natrag",
    challenges: {
      title: "Što želite prvo riješiti?",
      placeholder: "Odaberite glavni cilj",
      labels: {
        "growth-ops": "Optimizirati svoje growth marketing operacije",
        leads: "Dobiti više kvalificiranih leadova",
        ads: "Smanjiti CAC boljim oglasima na Googleu, Meti ili LinkedInu",
        conversion: "Pretvoriti više posjetitelja web stranice u leadove",
        outreach: "Poboljšati prodajnu prospekciju",
        content: "Stvarati više i bolji sadržaj i kreative",
        geo: "Bolje se rangirati na Googleu i u UI pretraživanju (SEO i GEO)",
        agents: "Sigurno uvesti UI agente u svoj tim",
      },
    },
    spend: {
      title: "Koliko mjesečno trošite na oglase?",
      monthly: "Mjesečna potrošnja na oglase",
      around: "Oko",
      perMonth: "/ mj.",
      less: "Manje",
      more: "Više",
      valueText: "{amount} mjesečno",
      noAds: "Još nema aktivnih oglasa",
    },
    contact: {
      title: "Kamo da pošaljemo pozivnicu?",
      email: "Poslovna e-pošta",
      emailPlaceholder: "vi@tvrtka.hr",
      phone: "Broj telefona",
      phonePlaceholder: "+385 91 234 5678",
      firstName: "Ime",
      lastName: "Prezime",
      website: "Web stranica tvrtke",
      websitePlaceholder: "tvrtka.hr",
      consent: {
        before: "Slanjem ovog obrasca pristajete da vas kontaktira tim Checkgrowa i prihvaćate naša",
        link: "Pravila privatnosti",
        after: ".",
      },
      submit: "Pošalji",
      sending: "Šaljemo…",
    },
    errors: {
      email: "Unesite valjanu poslovnu adresu e-pošte",
      companyEmail: "Unesite e-poštu svoje tvrtke",
      phoneRequired: "Unesite broj telefona",
      phoneInvalid: "Unesite valjan broj telefona, npr. +385 91 234 5678",
      firstName: "Unesite ime",
      lastName: "Unesite prezime",
      websiteRequired: "Unesite web stranicu tvrtke",
      websiteInvalid: "Unesite web stranicu u obliku tvrtka.hr",
    },
    booking: {
      taken: "Taj je termin upravo zauzet. Odaberite drugi.",
      tooMany: "Previše pokušaja. Pokušajte ponovno za nekoliko minuta.",
      failed: "Nismo uspjeli rezervirati taj termin. Pokušajte ponovno.",
    },
    time: {
      title: "Posljednji korak: rezervirajte razgovor s nama",
      loading: "Učitavamo slobodne termine",
      loadError: "Nismo uspjeli učitati kalendar.",
      loadErrorHint: "Vaši su odgovori ovdje spremljeni. Pokušajte ponovno za trenutak.",
      retry: "Pokušaj ponovno",
      confirm: "Rezerviraj razgovor",
      confirming: "Rezerviramo…",
      tailoredFor: "Prilagođeno za",
      edit: "Uredi",
      noAds: "Nema aktivnih oglasa",
      spendPerMonth: "{amount} / mj.",
      previousMonth: "Prethodni mjesec",
      nextMonth: "Sljedeći mjesec",
      dayUnavailable: "{day}, nema termina",
      zone: "Vremena u vašoj zoni: {zone}",
      timesOn: "Termini za {day}",
    },
  },
  confirmation: {
    meta: {
      title: "Demo potvrđen | Checkgrow",
      description: "Vaš Checkgrow demo je rezerviran.",
    },
    eyebrow: "Demo potvrđen",
    titleNamed: "Termin je rezerviran, {name}.",
    title: "Vaš demo je rezerviran.",
    thanks: "Hvala vam na vremenu. Jedva čekamo da vam pokažemo Checkgrow na primjeru vašeg poslovanja.",
    inviteTo: {
      before: "Pozivnica za kalendar i poveznica za Meet putuju na",
      after: ".",
    },
    inviteGeneric: "Provjerite pretinac e-pošte: pozivnica za kalendar i poveznica za Google Meet su na putu.",
    prepTitle: "Prije razgovora pripremamo",
    prep: {
      competitors: {
        title: "Analiza konkurencije",
        body: "S kim se natječete i kako se oni oglašavaju.",
        bodyNamed: "Tko su konkurenti za {site} i kako se oglašavaju.",
      },
      website: {
        title: "Pregled web stranice i konverzija",
        body: "Gdje posjetitelji odustaju i što prvo popraviti.",
      },
      strategy: {
        title: "Vaša UI strategija rasta",
        body: "Prvi plan i izvještaj, spremni da ih zajedno prođemo.",
      },
    },
    exploreFeatures: "Istražite značajke",
    backHome: "Natrag na početnu stranicu",
  },
};
