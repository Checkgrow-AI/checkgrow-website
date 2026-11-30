import type { Localized } from "../../types";
import type { common as source } from "../en/common";

export const common: Localized<typeof source> = {
  nav: {
    homeLabel: "Checkgrow početna stranica",
    links: {
      platform: "Platforma",
      solution: "Rješenje",
      stories: "Stvarne priče",
      features: "Značajke",
      pricing: "Cijene",
      faq: "FAQ",
    },
    bookDemo: "Razgovarajte s nama",
    openMenu: "Otvori izbornik",
    closeMenu: "Zatvori izbornik",
  },
  skipToContent: "Prijeđi na sadržaj",
  language: {
    label: "Jezik",
    choose: "Odaberite jezik",
    suggestion: "Ova je stranica dostupna i na hrvatskom.",
    switchTo: "Prebaci na hrvatski",
    dismiss: "Zatvori",
  },
  footer: {
    tagline: "Growth marketing izvorno temeljen na UI-ju. Jedan sustav u kojem se znanje, istraživanje, izvedba i mjerenje povezuju i nadograđuju.",
    links: {
      platform: "Platforma",
      solution: "Rješenje",
      stories: "Stvarne priče",
      features: "Značajke",
      sales: "Prodaja",
      pricing: "Cijene",
      faq: "Česta pitanja",
      useCases: "Slučajevi upotrebe",
      successStories: "Priče o uspjehu",
      news: "Novosti",
      bookDemo: "Razgovarajte s nama",
      documentation: "Dokumentacija",
      changelog: "Dnevnik promjena",
    },
    copyright: "© Copyright Checkgrow · checkgrow.com",
    backedBy: "Uz potporu",
    euAlt: "Sufinancira Europska unija",
    privacyPolicy: "Pravila privatnosti",
    terms: "Uvjeti korištenja",
    privacySettings: "Postavke privatnosti",
    legal:
      "Checkgrow d.o.o., registriran u Zagrebu, Hrvatska, PDV ID: HR16006061302, posluje u skladu s važećim propisima Republike Hrvatske i Europske unije. Ne prikupljamo, ne obrađujemo i ne pohranjujemo osobne ni poslovne podatke bez izričite privole korisnika ili zakonite osnove u smislu Opće uredbe o zaštiti podataka (GDPR). Sve integracije i autentifikacije odvijaju se sigurno putem ovlaštenih pružatelja usluga, a lozinke ne pohranjujemo niti pristupamo računima trećih strana bez odgovarajućeg dopuštenja. Sva prava, obveze, uvjeti korištenja podataka, uvjeti plaćanja i pojedinosti o usklađenosti u cijelosti su navedeni u našim Uvjetima korištenja i Pravilima privatnosti. Korištenjem platforme Checkgrow potvrđujete da ste upoznati s tim pravilima i da ih prihvaćate.",
  },
  notFound: {
    title: "Stranica nije pronađena",
    body: "Ova stranica ne postoji ili je premještena. Krenite od početne stranice ili pregledajte Novosti s našim najnovijim vodičima i pričama korisnika.",
    home: "Na početnu stranicu",
    browseNews: "Pregledajte Novosti",
  },
} as const;
