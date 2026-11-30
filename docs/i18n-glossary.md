# Translation glossary and style

The reference for every translation of checkgrow.com (see `docs/i18n.md`).
When the app (`checkgrow-insight-hub/src/locales`) names a feature, German
and Croatian follow it. The app's Portuguese is European, so Brazilian Portuguese follows
this file, not the app.

## Voice

Write as a native B2B marketer in that language would: direct, concrete,
confident, no hype, short sentences. Translate meaning and rhythm, not
words. Keep established marketing terms the audience uses at work (lead,
go-to-market, CMO, CAC) rather than forcing a translation nobody uses.

| | Address | Headlines | Notes |
|---|---|---|---|
| pt-BR | você (never tu, never o senhor) | sentence case | Brazilian vocabulary: equipe (not equipa), tela, celular, site, cadastro, contato |
| de | Sie (formal), consistently | sentence case; nouns capitalised | English terms hyphenate in compounds: Go-to-Market-Strategie, Sales-Team, KI-gestützt |
| fr | vous, consistently | sentence case | French typography is mandatory (below) |
| hr | formal vi (lower case), consistently | sentence case | Zagreb standard Croatian (ijekavian); the app's Croatian feature names; tvrtka, korisnik, web stranica |

## Names that never translate

Checkgrow, Grow (the assistant: "Ask Grow" → pt-BR "Pergunte ao Grow", de
„Grow fragen“, fr « Demander à Grow »), Growth Credits, plan names
(Business, Agency, Growth, Enterprise), customer and partner names, product
names of other companies, Creative Studio, Insights, Sales Brain.

## Feature and concept names

| English | pt-BR | de | fr | hr |
|---|---|---|---|---|
| Knowledge Center | Centro de conhecimento | Wissenszentrum | Centre de connaissances | Centar znanja |
| company brain | cérebro da empresa | Firmen-Brain | cerveau de l'entreprise | mozak tvrtke |
| Competitors | Concorrentes | Wettbewerber | Concurrents | Konkurenti |
| Campaigns | Campanhas | Kampagnen | Campagnes | Kampanje |
| Creative Studio | Creative Studio | Creative Studio | Creative Studio | Creative Studio |
| Content | Conteúdo | Inhalte | Contenus | Sadržaj |
| Social Media | Redes sociais | Social Media | Réseaux sociaux | Društvene mreže |
| Website (feature) | Site | Website | Site web | Web stranica |
| Calendar | Calendário | Kalender | Calendrier | Kalendar |
| Insights | Insights | Insights | Insights | Uvidi |
| Integrations | Integrações | Integrationen | Intégrations | Integracije |
| Sales Brain | Sales Brain | Sales Brain | Sales Brain | Sales Brain |
| Lists | Listas | Listen | Listes | Liste |
| Outreach | Prospecção | Outreach | Prospection | Prospekcija |
| Leads | Leads | Leads | Leads | Leadovi (UI: Potencijalni kupci) |
| Use cases | Casos de uso | Anwendungsfälle | Cas d'usage | Slučajevi upotrebe |
| buyer personas | personas | Buyer Personas | personas | kupovne persone |
| ideal customer profile (ICP) | perfil de cliente ideal (ICP) | ideales Kundenprofil (ICP) | profil client idéal (ICP) | profil idealnog kupca (ICP) |
| brand voice | tom de voz da marca | Markenstimme | ton de la marque | glas brenda |
| go-to-market | go-to-market | Go-to-Market | go-to-market | go-to-market |
| growth marketing | growth marketing | Growth-Marketing | growth marketing | growth marketing |
| AI | IA | KI | IA | UI (umjetna inteligencija) |
| AI-native | nativo em IA | KI-nativ | nativement IA | izvorno temeljen na UI-ju |
| agency | agência | Agentur | agence | agencija |
| success story | caso de sucesso | Erfolgsgeschichte | témoignage client | priča o uspjehu |
| Book a demo | Agendar uma demo | Demo buchen | Réserver une démo | Razgovarajte s nama |
| Talk to our team | Fale com nosso time | Mit uns sprechen (button), mit unserem Team sprechen (prose) | Parler à notre équipe | Razgovarajte s našim timom |
| Contact sales | Falar com vendas | Vertrieb kontaktieren | Contacter les ventes | Kontaktirajte prodaju |
| Pricing | Preços | Preise | Tarifs | Cijene |
| Real stories | Histórias reais | Echte Geschichten | Histoires vraies | Stvarne priče |

## Numbers, money and dates

Customer figures keep their value; only the format follows the language.
Prices are billed in euros; the currency selector only changes the display.

| | Number | Money | Date |
|---|---|---|---|
| en | 307,650 · 3.45% | €499 · US$27,000 | 23 November 2026 |
| pt-BR | 307.650 · 3,45% | € 499 · US$ 27.000 | 23 de novembro de 2026 |
| de | 307.650 · 3,45 % | 499 € · 27.000 US$ | 23. November 2026 |
| fr | 307 650 · 3,45 % | 499 € · 27 000 $ US | 23 novembre 2026 |
| hr | 307.650 · 3,45 % | 499 € · 27.000 USD | 23. studenoga 2026. |

In French, thousands and the space before % use the narrow no-break space
(U+202F); in German the space before % and € is a no-break space (U+00A0).
"x" multipliers stay: 30x → 30x (fr: 30 fois when written out in prose).

## Typography

- **pt-BR:** “aspas curvas”, ‘simples’ inside; em dash with spaces only when
  English had one; no space before punctuation.
- **de:** „Anführungszeichen“, ‚einfache‘ inside; Gedankenstrich – with
  spaces; never "Sie" lowercase when it means you.
- **fr:** « guillemets » with U+202F inside; U+202F before ; : ! ? and »;
  apostrophe ’ (typographic) in prose; no capitals after a colon.
- **hr:** „navodnici“ (low-high) as in Croatian print; no space before punctuation; dates with the genitive month and a final full stop (23. studenoga 2026.); the euro sign after the amount with a space.
- No straight double quotes in prose in any translation (`pnpm i18n:check`).

## Length

German runs about 30% longer than English, French 15–20%, Brazilian
Portuguese 15–25%. Buttons, nav labels, chips and badges have little room:
choose the shortest natural phrasing there (de "Demo buchen", not
„Eine Demo vereinbaren“). Headlines may wrap; never truncate meaning.
`pnpm i18n:layout` checks every page at 390, 768 and 1440 px.
