import type { Localized } from "../../types";
import type { common as source } from "../en/common";

export const common: Localized<typeof source> = {
  nav: {
    homeLabel: "Checkgrow-Startseite",
    links: {
      platform: "Plattform",
      solution: "Lösung",
      stories: "Echte Geschichten",
      features: "Funktionen",
      pricing: "Preise",
    },
    openMenu: "Menü öffnen",
    closeMenu: "Menü schließen",
  },
  /* the sign-up and sales calls to action, on every page */
  cta: {
    startFree: "Kostenlos starten",
    trialNote: "30 Tage kostenlos testen · Keine Kreditkarte nötig",
    contactSales: "Vertrieb kontaktieren",
  },
  skipToContent: "Zum Inhalt springen",
  language: {
    label: "Sprache",
    choose: "Sprache wählen",
    suggestion: "Diese Seite gibt es auch auf Deutsch.",
    switchTo: "Zu Deutsch wechseln",
    dismiss: "Schließen",
  },
  footer: {
    tagline: "KI-natives Growth-Marketing. Ein System, in dem Wissen, Recherche, Umsetzung und Messung ineinandergreifen und aufeinander aufbauen.",
    links: {
      platform: "Plattform",
      solution: "Lösung",
      stories: "Echte Geschichten",
      features: "Funktionen",
      sales: "Vertrieb",
      pricing: "Preise",
      faq: "FAQ",
      useCases: "Anwendungsfälle",
      news: "News",
      documentation: "Dokumentation",
      changelog: "Changelog",
    },
    copyright: "© Copyright Checkgrow · checkgrow.com",
    backedBy: "Unterstützt von",
    euAlt: "Kofinanziert von der Europäischen Union",
    privacyPolicy: "Datenschutzerklärung",
    terms: "Nutzungsbedingungen",
    privacySettings: "Datenschutzeinstellungen",
    legal:
      "Die Checkgrow d.o.o., eingetragen in Zagreb, Kroatien, USt-IdNr.: HR16006061302, arbeitet im Einklang mit den geltenden Vorschriften Kroatiens und der Europäischen Union. Wir erheben, verarbeiten oder speichern keine personenbezogenen oder geschäftlichen Daten ohne ausdrückliche Einwilligung der Nutzer oder eine Rechtsgrundlage im Sinne der Datenschutz-Grundverordnung (DSGVO). Alle Integrationen und Authentifizierungen laufen sicher über autorisierte Anbieter. Wir speichern keine Passwörter und greifen ohne entsprechende Berechtigung nicht auf Konten Dritter zu. Alle Rechte, Pflichten, Bedingungen zur Datennutzung, Zahlungsbedingungen und Compliance-Details sind vollständig in unseren Allgemeinen Geschäftsbedingungen und unserer Datenschutzerklärung geregelt. Mit der Nutzung der Checkgrow-Plattform erkennen Sie diese Richtlinien an und stimmen ihnen zu.",
  },
  notFound: {
    title: "Seite nicht gefunden",
    body: "Diese Seite existiert nicht oder ist umgezogen. Gehen Sie zur Startseite, oder stöbern Sie in den News nach unseren neuesten Anleitungen.",
    home: "Zur Startseite",
    browseNews: "News ansehen",
  },
};
