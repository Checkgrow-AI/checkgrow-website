import type { Localized } from "../../types";
import type { testimonials as source } from "../en/testimonials";

export const testimonials: Localized<typeof source> = {
  items: [
    {
      id: "salim-sayed",
      person: "Salim Sayed",
      role: "Direktor marketinga",
      company: "Payroll",
      photo: "/case-studies/salim-sayed.webp",
      quote:
        "To je dobro promišljen operativni sustav za rast koji povezuje marketing i prodaju, a upravi daje bolji uvid u sve.",
    },
    {
      id: "sophia-ahrel",
      person: "Sophia Ahrel",
      role: "Osnivačica",
      company: "Ahrel&Co",
      attribution: "Osnivačica, Ahrel&Co · Mentorica, Brighteye Ventures",
      photo: "/case-studies/sophia-ahrel.webp",
      quote:
        "Ovo je cijeli go-to-market tehnološki stack na jednom mjestu. Super je praktično jer imate kontekst i sve ostalo na jednoj platformi.",
    },
    {
      id: "amanda-bester",
      person: "Amanda Bester",
      role: "Osnivačica",
      company: "Pragmattica Consulting",
      photo: "/case-studies/amanda-bester-retouched.webp",
      quote:
        "CheckGrow je toliko uvjerljiv jer marketinšku strategiju, planiranje kampanja, izvedbu i uvid u rezultate objedinjuje u jednu povezanu platformu",
    },
    {
      id: "witrina",
      person: "Ivo Pavlović",
      role: "Osnivač i CEO",
      company: "Witrina",
      photo: "/case-studies/ivo-witrina-retouched.webp",
      logo: "/client-logos/witrina.svg",
      metrics: ["100k+ € organskog prihoda"],
      quote:
        "Nismo htjeli napraviti još jedan webshop. Htjeli smo kurirani digitalni prostor koji ljudi rado pregledavaju. Checkgrow nam je dao pokretač da stvaramo u velikom opsegu, a da pritom ne izgubimo svoj brend.",
    },
    {
      id: "wespa",
      person: "Milena Urban",
      role: "CFO",
      company: "WESPA",
      photo: "/case-studies/milena-wespa.avif",
      logo: "/client-logos/wespa.svg",
      metrics: ["3x rast", "8x ROI"],
      quote:
        "Postavljanje je trajalo nekoliko minuta, a već nakon nekoliko sati sve je išlo glađe. Sučelje je čisto, automatizacije su promišljene i ništa nije napuhano. Lako je to jedna od najpametnijih odluka koje smo donijeli ove godine.",
    },
    {
      id: "minka",
      person: "Vikram R.",
      role: "CPO",
      company: "Minka",
      photo: "/case-studies/vikram-minka-enhanced.webp",
      logo: "/client-logos/minka.svg",
      metrics: ["30+ enterprise SQL-ova"],
      quote:
        "Checkgrow nas je pokrenuo s GTM strategijom u uskoj tehničkoj niši. Iz suradnje smo puno naučili, od SEO-a do oglašavanja na LinkedInu. Sada smo u puno boljoj poziciji da svoje usluge predstavimo tržištu.",
    },
    {
      id: "woodoz",
      person: "Petar Curic",
      role: "CEO",
      company: "Woodoz",
      photo: "/case-studies/petar-curic.jpg",
      focus: "object-[64%_22%]",
      logo: "/client-logos/woodoz.svg",
      metrics: ["400+ korisnika koji plaćaju"],
      quote:
        "Imali smo viziju i proizvod, ali ne i pokretač rasta. Checkgrow nam je pomogao sve strukturirati, od kampanja do sadržaja. Prvi put je naš go-to-market djelovao koordinirano i skalabilno.",
    },
  ],
};
