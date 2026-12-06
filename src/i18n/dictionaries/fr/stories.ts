import type { Localized } from "../../types";
import type { stories as source } from "../en/stories";

/* Témoignages clients. Chaque chiffre garde sa valeur ; seul le format
   change (docs/i18n-glossary.md). Images, slugs et ids ne changent jamais. */
export const stories: Localized<typeof source> = {
  /* the section's listing page and the story pages' chrome */
  page: {
    meta: {
      title: "Témoignages clients en growth marketing | Checkgrow",
      description: "Comment de vraies équipes grandissent avec Checkgrow : plus de réservations, plus de leads et un coût par achat réduit, chaque chiffre daté et confirmé par le client.",
    },
    /* the collection's name: structured data and the share image's alt text */
    name: "Témoignages clients Checkgrow",
    label: "Histoires vraies",
    heading: "Témoignages clients en growth marketing",
    intro: "De vraies équipes, de vrais chiffres. Comment des entreprises planifient, lancent et mesurent leur croissance avec Checkgrow, chaque chiffre daté et confirmé par le client.",
    testimonialsLabel: "Ce que disent nos clients",
    listTitle: "Témoignages clients",
    count: { one: "{n} témoignage", other: "{n} témoignages" },
    /* the structured-data breadcrumb and the article's section */
    breadcrumb: "Témoignages clients",
    metaTitle: "{title} | Témoignages clients Checkgrow",
  },
  items: [
    {
      "slug": "cuixmala-first-campaign-us-27000-booking",
      "company": "Cuixmala",
      "draft": false,
      "title": "Comment le resort de luxe Cuixmala a dépassé 300 000 $ US de réservations avec ses premières campagnes",
      "description": "Comment Cuixmala, resort de luxe mexicain, a lancé ses premières publicités avec Checkgrow : 307 650 $ US de réservations, un chiffre d’affaires en hausse de 369 % et une première réservation de 27 000 $ US.",
      "kicker": "Hôtellerie, Mexique",
      "publishedAt": "2026-10-06",
      "heroStats": [
        {
          "value": "307 650 $ US",
          "label": "de réservations enregistrées dans Google Analytics pendant que Checkgrow gérait les campagnes de Cuixmala, du 15 septembre au 22 novembre",
          "big": true
        },
        {
          "value": "369 %",
          "label": "de croissance du chiffre d’affaires des réservations par rapport à la période précédente de même durée"
        },
        {
          "value": "27 000 $ US",
          "label": "la première réservation issue des campagnes Google Ads de Cuixmala, confirmée dans son système de réservation"
        }
      ],
      "features": [
        "Centre de connaissances",
        "Concurrents",
        "Campagnes",
        "Creative Studio",
        "Insights"
      ],
      "hero": {
        "src": "/success-stories/cuixmala-first-campaign-us-27000-booking/cuixmala-luxury-resort-casa-cuixmala-pacific-coast-mexico.webp",
        "alt": "Casa Cuixmala, la maison principale à coupole du resort de luxe Cuixmala, nichée dans la jungle au-dessus de la plage et de l’océan Pacifique, à Jalisco, au Mexique",
        "width": 1000,
        "height": 680
      },
      "clientMark": "CUIXMALA",
      "about": {
        "summary": "Un resort de luxe sur la côte pacifique du Mexique, au cœur d’une réserve naturelle privée, qui accueille des hôtes depuis 1987.",
        "facts": [
          {
            "label": "Secteur",
            "value": "Hôtellerie, resort de luxe"
          },
          {
            "label": "Localisation",
            "value": "Jalisco, Mexique"
          },
          {
            "label": "Marché",
            "value": "Voyageurs aux États-Unis et au Mexique"
          },
          {
            "label": "Période couverte",
            "value": "Du 15 septembre au 22 novembre 2026"
          }
        ]
      },
      "lead": "Cuixmala accueille des hôtes dans son domaine de la côte pacifique mexicaine depuis 1987, mais n’avait jamais fait de publicité. Ses premières campagnes payantes, menées par Checkgrow, ont été lancées sur Google et Meta en septembre. En quelques semaines, Google Ads a enregistré la première réservation : un séjour de 27 000 $ US, confirmé dans le système de réservation de Cuixmala. Au 22 novembre, Google Analytics avait enregistré 307 650 $ US de réservations depuis le lancement, soit 369 % de plus que sur la période précédente de même durée. La vérification de cette première réservation a aussi révélé une faille de suivi qu’il valait mieux corriger tôt.",
      "takeaways": [
        "Dans le Centre de connaissances de Checkgrow, le cerveau de l’entreprise de Cuixmala décrivait son offre en détail : 6 produits, 4 personas, 3 profils clients idéaux et 5 cas d’usage.",
        "Le module Concurrents de Checkgrow a suivi 14 resorts concurrents : 8 faisaient de la publicité, avec 166 annonces actives sur Meta, tandis que les 210 000 abonnés Instagram de Cuixmala le classaient 3e sur 14.",
        "Checkgrow a planifié la campagne « Cuixmala : The Reserve Awaits » et généré ses publicités dans Creative Studio à partir des photos du resort, en anglais pour les États-Unis et en espagnol pour le Mexique.",
        "Google Ads a enregistré la première réservation, d’une valeur de 27 000 $ US, et elle correspondait exactement au système de réservation de Cuixmala.",
        "Du 15 septembre au 22 novembre, Google Analytics a enregistré 44 réservations pour 307 650 $ US, soit un chiffre d’affaires des réservations en hausse de 369 % par rapport à la période précédente de même durée. Google a été le premier canal d’acquisition pour 270 230 $ US de ce total.",
        "Insights a montré que Google Analytics avait enregistré l’achat sans sa source : une faille de balisage détectée dès les premières semaines, et non des mois plus tard."
      ],
      "keywords": [
        "marketing hôtelier",
        "publicité resort de luxe",
        "Google Ads pour les hôtels",
        "publicité Meta pour les hôtels",
        "suivi des réservations",
        "veille concurrentielle",
        "campagnes multilingues",
        "attribution marketing",
        "plateforme marketing IA",
        "Mexique",
        "Cuixmala",
        "Checkgrow"
      ],
      "sections": [
        {
          "label": "Le défi",
          "title": "Un resort de luxe qui se lance dans la publicité",
          "blocks": [
            {
              "type": "p",
              "text": "Cuixmala est un lieu rare : des villas privées, son propre restaurant et une réserve naturelle privée sur la côte pacifique. Le domaine accueillait des hôtes depuis près de quarante ans sans avoir jamais lancé la moindre campagne payante."
            },
            {
              "type": "p",
              "text": "Une première campagne soulève deux questions à la fois. Où se situe un resort comme Cuixmala sur un marché rempli de concurrents à l’image soignée ? Et une fois les publicités en ligne, comment savoir si elles fonctionnent, quand un client passe par plusieurs pages et plusieurs systèmes entre le clic et le séjour confirmé, et que chaque plateforme publicitaire compte les résultats à sa manière ?"
            }
          ]
        },
        {
          "label": "Cerveau de l’entreprise",
          "title": "D’abord, mettre l’offre de Cuixmala en mots",
          "blocks": [
            {
              "type": "p",
              "text": "Checkgrow a piloté le lancement depuis un seul espace de travail, en commençant par le Centre de connaissances. L’offre de Cuixmala y a été décrite en détail : 6 produits, 4 personas, 3 profils clients idéaux et 5 cas d’usage. Ce cerveau de l’entreprise est devenu le brief de tout ce qui a suivi, du choix des personnes à toucher au message de chaque publicité."
            },
            {
              "type": "p",
              "text": "Les comptes Google Analytics, Meta et Google Ads de Cuixmala ont ensuite été connectés à Insights, pour mesurer chaque canal côte à côte dès le premier jour de la campagne."
            }
          ]
        },
        {
          "label": "Veille concurrentielle",
          "title": "Les publicités et l’audience de chaque resort concurrent, suivies au même endroit",
          "blocks": [
            {
              "type": "p",
              "text": "Dans Concurrents, Checkgrow suit 14 resorts concurrents de la côte pacifique mexicaine et chacune de leurs publicités, actualisées par une analyse mensuelle. La première vue a montré qui courtisait vraiment les mêmes voyageurs : 8 des 14 faisaient de la publicité, avec 166 annonces actives au total, toutes sur Meta. Almar Resort arrivait en tête avec 40, suivi de The St. Regis Punta Mita avec 36, de Garza Blanca Preserve avec 27, puis de Hotel Mousai et Secrets Vallarta Bay avec 19 chacun."
            },
            {
              "type": "figure",
              "variant": "narrow",
              "image": {
                "src": "/success-stories/cuixmala-first-campaign-us-27000-booking/cuixmala-competitors-who-is-advertising-resort-ads.webp",
                "alt": "Le module Concurrents de Checkgrow, vue Qui fait de la publicité, pour Cuixmala : 14 resorts concurrents suivis, 8 qui font de la publicité, 166 annonces actives sur Meta, avec en tête Almar Resort (40), The St. Regis Punta Mita (36), Garza Blanca Preserve Resort & Spa (27), Hotel Mousai Puerto Vallarta et Secrets Vallarta Bay (19 chacun), puis Casa Velas (16), Chable (7) et Las Alamandas (2)",
                "width": 1310,
                "height": 1086
              },
              "caption": "Qui fait de la publicité parmi les 14 concurrents suivis par Cuixmala, dans le module Concurrents de Checkgrow."
            },
            {
              "type": "p",
              "text": "Le tableau de bord Concurrents a ensuite montré où se situait Cuixmala. Sur Instagram, ses 210 000 abonnés le classaient 3e des 14 resorts, 357 % au-dessus de la médiane des concurrents, derrière seulement The St. Regis Punta Mita et ses 2,5 millions d’abonnés, et Secrets Vallarta Bay. Sur LinkedIn, c’était l’inverse : 934 abonnés, 85 % sous la médiane. Une marque forte d’une audience visuelle importante et presque absente de la publicité payante : exactement l’espace qu’une première campagne pouvait exploiter."
            },
            {
              "type": "figure",
              "variant": "wide",
              "image": {
                "src": "/success-stories/cuixmala-first-campaign-us-27000-booking/cuixmala-competitors-dashboard-instagram-linkedin-ads.webp",
                "alt": "Tableau de bord Concurrents de Checkgrow pour Cuixmala : sa position face à 14 concurrents, avec 934 abonnés LinkedIn, 210 k abonnés Instagram (3e rang, 357 % au-dessus de la médiane) et 161 publicités actives chez les concurrents sur Meta, avec en tête Almar Resort et The St. Regis Punta Mita",
                "width": 2000,
                "height": 1071
              },
              "caption": "Cuixmala face à ses 14 concurrents sur LinkedIn, sur Instagram et en publicité, dans le tableau de bord Concurrents de Checkgrow."
            },
            {
              "type": "p",
              "text": "L’analyse a aussi montré la patience de la concurrence : le concurrent le plus actif diffusait la même publicité depuis 260 jours. Cuixmala n’allait pas l’emporter sur le volume. Il lui fallait choisir avec précision à qui parler, et quoi dire."
            }
          ]
        },
        {
          "label": "Campagnes",
          "title": "The Reserve Awaits, en deux langues",
          "blocks": [
            {
              "type": "p",
              "text": "Dans Campagnes, Checkgrow a planifié « Cuixmala : The Reserve Awaits » pour les voyageurs aux États-Unis, avec des versions espagnoles des mêmes publicités pour le marché mexicain. La campagne a démarré sur Google, puis sur Meta trois jours plus tard."
            },
            {
              "type": "p",
              "text": "Les publicités, créées dans Creative Studio, vendent ce qu’aucun concurrent ne peut copier : le sentiment d’être à l’écart du monde. Une table dressée sous une arche blanche face à la mer, une porte sculptée qui s’ouvre sur une terrasse, la maison principale à coupole encadrée de palmiers, avec des accroches comme « Where Restorative Stays Begin in Seclusion » et « Un santuario natural en la costa de México »."
            },
            {
              "type": "gallery",
              "images": [
                {
                  "src": "/success-stories/cuixmala-first-campaign-us-27000-booking/cuixmala-meta-ad-restorative-stays-dining-arch-sea-view.webp",
                  "alt": "Publicité Meta de Cuixmala : une table sous une arche blanche avec vue sur la mer, le titre « Where Restorative Stays Begin in Seclusion » et un bouton « Book your stay »",
                  "width": 900,
                  "height": 1125
                },
                {
                  "src": "/success-stories/cuixmala-first-campaign-us-27000-booking/cuixmala-meta-ad-restorative-stays-terrace-doorway.webp",
                  "alt": "Publicité Meta de Cuixmala : une porte sculptée qui s’ouvre sur une terrasse au-dessus de la mer, le titre « Where Restorative Stays Begin in Seclusion » et un bouton « Book your stay »",
                  "width": 900,
                  "height": 1125
                },
                {
                  "src": "/success-stories/cuixmala-first-campaign-us-27000-booking/cuixmala-meta-ad-private-reserve-pacific-coast.webp",
                  "alt": "Publicité Meta de Cuixmala : une table en terrasse au-dessus de la jungle et du littoral, le titre « A Private Reserve on Mexico’s Pacific Coast » et un bouton « Book your stay »",
                  "width": 900,
                  "height": 1125
                },
                {
                  "src": "/success-stories/cuixmala-first-campaign-us-27000-booking/cuixmala-meta-ad-spanish-santuario-natural-mexico.webp",
                  "alt": "Publicité Meta de Cuixmala en espagnol : la maison principale à coupole encadrée de palmiers, la mer en arrière-plan, le titre « Un santuario natural en la costa de México » et un bouton « Reserva tu estancia »",
                  "width": 900,
                  "height": 1125
                }
              ],
              "caption": "Publicités pour « Cuixmala : The Reserve Awaits », en anglais et en espagnol."
            },
            {
              "type": "p",
              "text": "Creative Studio les a construites à partir du matériel de Cuixmala. L’équipe lui a fourni les photos du restaurant, des extérieurs et du littoral, ainsi que la campagne elle-même comme contexte, puis a décrit ce dont elle avait besoin. Chaque demande renvoyait une série de publicités finalisées au bon format, et un simple message comme « génère 3 options de plus avec l’autre photo en contexte » suffisait pour obtenir la série suivante, en 4:5, 1:1, 1,91:1 ou 9:16."
            },
            {
              "type": "figure",
              "variant": "wide",
              "image": {
                "src": "/success-stories/cuixmala-first-campaign-us-27000-booking/cuixmala-creative-studio-ai-luxury-resort-ads.webp",
                "alt": "Creative Studio de Checkgrow pour Cuixmala : trois publicités de resort de luxe générées par IA, « A Private Reserve on Mexico’s Pacific Coast » et « Where Restorative Stays Begin in Seclusion », construites à partir des photos du restaurant et des extérieurs de Cuixmala, avec la campagne The Reserve Awaits comme contexte et des options de format et de proportions",
                "width": 2000,
                "height": 1076
              },
              "caption": "Publicités de Cuixmala générées dans Creative Studio de Checkgrow à partir de ses propres photos et du contexte de la campagne."
            },
            {
              "type": "p",
              "text": "Sur Meta, les premières publicités ont touché 49 403 personnes et généré 2 039 clics, avec un taux de clics de 3,45 %, tandis que Google Ads apportait 4 228 clics en septembre. Chacun de ces clics pouvait être suivi dans Insights, à côté des autres."
            }
          ]
        },
        {
          "label": "Ce que Checkgrow a trouvé",
          "title": "Une réservation de 27 000 $ US, et la faille qu’elle cachait",
          "blocks": [
            {
              "type": "p",
              "text": "Quand la première réservation est arrivée, Checkgrow ne s’est pas contenté de la célébrer. Il l’a vérifiée partout où elle devait apparaître. Google Ads l’avait enregistrée avec sa valeur, et l’entrée correspondait exactement au système de réservation de Cuixmala : un séjour de 27 000 $ US."
            },
            {
              "type": "p",
              "text": "Google Analytics avait lui aussi enregistré l’achat, mais pas sa provenance. Les balises de campagne étaient configurées dans Google Ads, mais n’arrivaient jamais jusqu’à Analytics : la réservation n’affichait donc aucune source. À s’en tenir à Analytics, la première réservation de la campagne n’aurait jamais été attribuée à Google Ads."
            },
            {
              "type": "p",
              "text": "C’est exactement le type de faille qu’il vaut mieux repérer dans les premières semaines d’une campagne, tant qu’elle est encore minime, plutôt que des mois plus tard, quand des décisions budgétaires en dépendent."
            }
          ]
        },
        {
          "label": "Les résultats",
          "title": "Plus de 300 000 $ US de réservations, un chiffre d’affaires en hausse de 369 %",
          "blocks": [
            {
              "type": "p",
              "text": "Le lancement a produit le résultat qui compte le plus pour un resort : des réservations réelles et confirmées. La première, issue de la recherche payante, valait 27 000 $ US et est arrivée dès les premières semaines de la campagne. Au 22 novembre, Google Analytics avait enregistré 44 réservations pour 307 650 $ US depuis le lancement, contre 6 sur la période précédente de même durée, et le chiffre d’affaires des réservations était en hausse de 369 %. Google a été le premier canal d’acquisition pour 270 230 $ US de ce total, suivi des visites directes avec 21 155 $ US et d’Instagram avec 12 002 $ US."
            },
            {
              "type": "stats",
              "variant": "results",
              "items": [
                {
                  "value": "307 650 $ US",
                  "label": "de réservations enregistrées dans Google Analytics, du 15 septembre au 22 novembre",
                  "big": true
                },
                {
                  "value": "369 %",
                  "label": "de croissance du chiffre d’affaires des réservations par rapport à la période précédente de même durée"
                },
                {
                  "value": "44",
                  "label": "réservations, contre 6 sur la période précédente de même durée"
                },
                {
                  "value": "27 000 $ US",
                  "label": "pour la première réservation issue de Google Ads, rapprochée du système de réservation de Cuixmala"
                }
              ]
            },
            {
              "type": "p",
              "text": "Insights a aussi montré d’où venait déjà l’intérêt. En septembre, la recherche organique Google a produit 6 623 événements clés à partir de 4 718 sessions, et la page des tarifs retenait l’attention, avec un taux d’engagement de 88,2 % sur 1 271 sessions. Avec tous les canaux réunis dans une seule vue, Cuixmala voit désormais ce que chacun apporte, et où le suivi doit encore être amélioré."
            }
          ]
        }
      ],
      "statement": {
        "text": "Au cours de ses dix premières semaines de campagne avec Checkgrow, Cuixmala a dépassé 300 000 $ US de réservations, avec un chiffre d’affaires en hausse de 369 %. Sa première réservation Google Ads, d’une valeur de 27 000 $ US, a aussi montré où le suivi faisait défaut, et c’est exactement ce qu’il faut savoir tôt, avant qu’une campagne ne prenne de l’ampleur.",
        "cite": "Checkgrow"
      },
      "faq": [
        {
          "q": "Comment un hôtel ou un resort de luxe peut-il se lancer dans la publicité en ligne avec Checkgrow ?",
          "a": "En pilotant le lancement depuis un seul espace de travail Checkgrow : décrivez l’établissement, ses clients et ses offres dans le Centre de connaissances, analysez les hôtels concurrents dans Concurrents, planifiez les campagnes dans Campagnes et mesurez tous les canaux ensemble dans Insights. Cuixmala, un resort de luxe au Mexique, a ainsi lancé ses premières campagnes payantes, enregistré une réservation de 27 000 $ US en quelques semaines et dépassé 300 000 $ US de réservations en dix semaines."
        },
        {
          "q": "Que doit contenir le cerveau de l’entreprise d’un hôtel ?",
          "a": "Tout ce dont un bon brief de campagne a besoin : les chambres, villas et expériences proposées, les types de clients et leur provenance, les profils clients idéaux et les raisons pour lesquelles on réserve. Le Centre de connaissances de Cuixmala contenait 6 produits, 4 personas, 3 profils clients idéaux et 5 cas d’usage, qui ont déterminé qui les publicités touchaient et ce qu’elles disaient."
        },
        {
          "q": "Comment Checkgrow suit-il les publicités des hôtels concurrents ?",
          "a": "Le module Concurrents de Checkgrow s’appuie sur une recherche par IA pour suivre les hôtels et resorts que vous choisissez, avec une analyse mensuelle de leurs publicités actives sur Meta et LinkedIn et un tableau de bord qui montre votre position sur Instagram, sur LinkedIn et en publicité. Cuixmala a ainsi embrassé d’un seul coup d’œil les 166 publicités actives de ses 14 resorts concurrents, et constaté que son audience Instagram se classait 3e sur 14."
        },
        {
          "q": "Comment savoir si une réservation vient vraiment de Google Ads ?",
          "a": "Vérifiez-la dans chaque système censé l’enregistrer : Google Ads, Google Analytics et le moteur de réservation. Checkgrow Insights réunit Google Analytics, Google Ads et Meta dans une seule vue, ce qui permet de retracer et de comparer une réservation. La réservation de 27 000 $ US de Cuixmala apparaissait dans Google Ads avec sa valeur et correspondait exactement à son système de réservation."
        },
        {
          "q": "Pourquoi Google Analytics afficherait-il une réservation sans source ?",
          "a": "Le plus souvent parce que les informations de campagne de la plateforme publicitaire ne sont pas transmises à Analytics : la visite arrive sans ses balises de campagne. La réservation est enregistrée, mais pas attribuée à la publicité qui l’a générée. Insights l’a fait apparaître pour Cuixmala dès les premières semaines, quand c’était encore facile à corriger."
        },
        {
          "q": "Une marque de luxe peut-elle créer avec l’IA des publicités fidèles à son image ?",
          "a": "Oui, si l’IA travaille à partir du matériel de la marque. Creative Studio de Checkgrow utilise vos photos, votre marque et votre campagne comme contexte, pour que les publicités ressemblent à votre établissement plutôt qu’à des images de banque. Les publicités de Cuixmala ont été générées à partir de ses propres photos du restaurant, des extérieurs et du littoral, et chaque nouvelle variante n’a demandé qu’une phrase."
        },
        {
          "q": "Checkgrow peut-il mener des campagnes en plusieurs langues ?",
          "a": "Oui. Une campagne Checkgrow peut décliner les mêmes créations en plusieurs langues pour différents marchés, tout en gardant une seule stratégie. La campagne de Cuixmala a été diffusée en anglais pour les voyageurs aux États-Unis et en espagnol pour le marché mexicain."
        }
      ],
      "footnote": "Chiffres issus de l’espace de travail Checkgrow de Cuixmala. Le chiffre d’affaires des réservations, le nombre de réservations et les premiers canaux d’acquisition proviennent des données d’achat de Google Analytics du 15 septembre au 22 novembre 2026, comparées à la période précédente de même durée. Les autres chiffres de campagne et de concurrence couvrent la période du 15 septembre au 5 octobre 2026 ; les chiffres de clics du site web et de Google Ads couvrent le mois de septembre. La valeur de la réservation de 27 000 $ US a été confirmée par Cuixmala. Nombre d’abonnés sur les réseaux sociaux relevé pour la dernière fois le 27 avril 2026."
    },
    {
      "slug": "boont-30x-cheaper-meta-purchases",
      "company": "Boont",
      "draft": false,
      "title": "Comment l’assureur en ligne croate Boont a rendu ses achats Meta 30 fois moins chers",
      "description": "Comment Boont a corrigé ce que Meta pouvait voir, créé ses publicités dans Creative Studio de Checkgrow et testé une nouvelle campagne : des achats 30 fois moins chers, puis 2 fois plus de conversions.",
      "kicker": "Assurance, Croatie",
      "publishedAt": "2026-10-12",
      "heroStats": [
        {
          "value": "30x",
          "label": "moins cher par achat dans les premiers jours de la nouvelle campagne : 70,85 € contre 2 121,05 € pour la campagne existante de Boont"
        },
        {
          "value": "2x",
          "label": "plus de conversions quand les deux campagnes sont comparées sur les mêmes jours : 10 contre 5, à 69,45 € l’une contre 144,41 €"
        }
      ],
      "features": [
        "Centre de connaissances",
        "Creative Studio",
        "Calendrier",
        "Campagnes",
        "Insights"
      ],
      "hero": {
        "src": "/success-stories/boont-30x-cheaper-meta-purchases/boont-meta-ad-car-insurance-drive-less-pay-less.webp",
        "alt": "Publicité Meta de Boont pour l’assurance auto en ligne, issue de la campagne de Checkgrow : « Voziš manje od 5.000 km ? Saznaj koliko štediš » (Vous roulez moins de 5 000 km ? Découvrez combien vous économisez), avec un SUV gris et un bouclier vert",
        "width": 1600,
        "height": 900
      },
      "clientMark": "",
      "about": {
        "summary": "Un intermédiaire en assurance basé à Zagreb, fondé en 2022, qui vend une assurance auto numérique avec du cashback pour les conducteurs prudents.",
        "facts": [
          {
            "label": "Secteur",
            "value": "Assurance, assurance auto numérique"
          },
          {
            "label": "Localisation",
            "value": "Zagreb, Croatie"
          },
          {
            "label": "Marché",
            "value": "Conducteurs en Croatie"
          },
          {
            "label": "Période couverte",
            "value": "De septembre à octobre 2026"
          }
        ]
      },
      "lead": "Boont vend de l’assurance auto en ligne en Croatie et récompense les conducteurs prudents par du cashback. Son équipe faisait déjà de la publicité sur Meta, mais la campagne ne voyait pas les contrats vendus. Checkgrow a d’abord corrigé ce que Meta pouvait voir, puis lancé une seconde campagne à côté de celle de Boont. Dans ses premiers jours, la nouvelle campagne a généré des achats à 70,85 € l’unité, contre 2 121,05 € pour la campagne existante : un coût par achat 30 fois inférieur.",
      "takeaways": [
        "Le site de Boont a enregistré 294 paiements finalisés en un mois, alors que Meta n’en rapportait aucun pour sa campagne. Checkgrow Insights a repéré l’écart en lisant Google Analytics et Meta côte à côte.",
        "Checkgrow a connecté Google Analytics, Meta Ads et Google Ads à Insights et constitué le cerveau de l’entreprise de Boont dans le Centre de connaissances avant de toucher à la moindre publicité.",
        "Les nouvelles publicités de Boont ont été générées dans Creative Studio de Checkgrow, en croate et à partir de sa propre marque. Chaque version est conservée, et un clic suffit pour programmer une publication ou créer des variantes d’une image.",
        "Une seconde campagne Meta, avec des audiences similaires et de remarketing, a tourné à côté de celle de Boont. Dans ses premiers jours, elle a généré des achats à 70,85 € l’unité contre 2 121,05 €, soit 30 fois moins.",
        "Sa publicité principale est vite devenue l’annonce gagnante n° 1 du compte, avec 50 % de toutes les conversions à 79,88 € chacune, et un clic sur « Générer une annonce similaire » lance la série suivante."
      ],
      "keywords": [
        "marketing assurance",
        "suivi des publicités Meta",
        "suivi des conversions",
        "coût par achat",
        "test de campagne Meta",
        "audiences similaires",
        "reciblage publicitaire",
        "attribution marketing",
        "plateforme marketing IA",
        "assurance auto en ligne Croatie",
        "Boont",
        "Checkgrow"
      ],
      "sections": [
        {
          "label": "Le défi",
          "title": "Un assureur en ligne dont les publicités ne voyaient pas les ventes",
          "blocks": [
            {
              "type": "p",
              "text": "Boont est un intermédiaire en assurance de Zagreb, fondé en 2022. Avec Groupama osiguranje, il vend une assurance auto que les conducteurs souscrivent et gèrent entièrement en ligne, avec du cashback pour ceux qui roulent sans sinistre."
            },
            {
              "type": "p",
              "text": "L’équipe marketing de Boont gérait déjà sa propre campagne Meta, active depuis juin 2024 et ciblant de larges audiences sur Facebook et Instagram. À l’arrivée de Checkgrow, la première mission consistait simplement à épauler l’équipe sur les campagnes en cours. Mais derrière se cachait un problème plus important."
            },
            {
              "type": "p",
              "text": "Des clients achetaient des contrats sur le site, mais Meta ne rattachait pas ces ventes à la campagne. Sans ce signal, personne ne pouvait dire quelle publicité vendait un contrat et laquelle ne faisait que dépenser, et Meta ne pouvait pas apprendre à qui montrer les publicités."
            }
          ]
        },
        {
          "label": "Données connectées",
          "title": "Tout connecter avant de changer quoi que ce soit",
          "blocks": [
            {
              "type": "p",
              "text": "Checkgrow a commencé par connecter, pas par modifier les publicités. Google Analytics, Meta Ads et Google Ads ont rejoint Insights, ce qui permettait enfin de lire côte à côte les paiements sur le site et les résultats publicitaires. Le profil de Boont a rejoint le Centre de connaissances, pour que chaque recommandation parte de la façon dont Boont vend réellement."
            },
            {
              "type": "p",
              "text": "La première synthèse d’Insights a rendu l’écart impossible à ignorer. Le site avait enregistré 294 paiements finalisés en un mois, alors que Meta ne rapportait aucun résultat pour la campagne de Boont. Le verdict de la synthèse était sans détour :"
            },
            {
              "type": "callout",
              "text": "Aucune campagne Meta ne peut être jugée gagnante ou perdante de façon mesurable tant que le reporting des conversions n’est pas corrigé.",
              "cite": "Synthèse Checkgrow Insights"
            }
          ]
        },
        {
          "label": "Test de campagne",
          "title": "Une seconde campagne, en parallèle",
          "blocks": [
            {
              "type": "p",
              "text": "Plutôt que de couper la campagne de Boont, Checkgrow a lancé la sienne à côté, pour mesurer les deux dans les mêmes conditions. CheckGrow Conversion a démarré sur Meta avec de nouvelles publicités générées dans Creative Studio et deux ensembles de publicités : l’un pour les personnes qui ressemblent aux acheteurs de Boont, construit sur une audience similaire, l’autre pour celles qui avaient déjà visité le site, construit sur le remarketing."
            },
            {
              "type": "p",
              "text": "La publicité principale s’adressait à un conducteur bien précis : « VOZIŠ MANJE OD 5.000 KM ? » (Vous roulez moins de 5 000 km ?), sous la promesse « Voziš bez štete, plaćaš manje » (Roulez sans sinistre, payez moins). Dans les Annonces gagnantes d’Insights, elle arrive en tête des conversions sur l’ensemble du compte."
            }
          ]
        },
        {
          "label": "Creative Studio",
          "title": "Chaque publicité créée à partir de la marque Boont, en quelques clics",
          "blocks": [
            {
              "type": "p",
              "text": "Les publicités de la nouvelle campagne sont sorties de Creative Studio. L’équipe décrit son besoin avec des mots simples, et Checkgrow crée images, publications et publicités à partir de la marque Boont : ses couleurs, ses pages produits et ses propres photos, utilisées comme contexte pour chaque série. Chaque demande produit une série de cinq, au format et à la taille qu’exige le canal."
            },
            {
              "type": "figure",
              "variant": "wide",
              "image": {
                "src": "/success-stories/boont-30x-cheaper-meta-purchases/boont-creative-studio-ai-car-insurance-ads-croatian.webp",
                "alt": "Creative Studio de Checkgrow pour Boont : une série de publicités d’assurance auto en croate générées par IA, avec le titre « Povrat novca svakih 12 tjedana » (Cashback toutes les 12 semaines), construites à partir du contexte de marque de Boont, dont son image de présentation, des écrans de son application mobile et la page produit boont.hr",
                "width": 2000,
                "height": 1072
              },
              "caption": "Une série de publicités Boont générée dans Creative Studio de Checkgrow, avec à droite le contexte de marque utilisé."
            },
            {
              "type": "p",
              "text": "Les séries de Boont étaient rédigées en croate et reprenaient ses vraies promesses : du cashback toutes les 12 semaines pour les conducteurs prudents, une assurance gérée entièrement en ligne et une récompense pour le parrainage d’un ami. Certaines séries allaient plus loin, avec des publicités humoristiques dont 26 ont été mises en favoris. Au lieu de briefer un graphiste et d’attendre plusieurs jours une série de propositions, l’équipe pouvait réagir à une série en quelques minutes et dire simplement quoi changer pour la suivante."
            },
            {
              "type": "figure",
              "variant": "wide",
              "image": {
                "src": "/success-stories/boont-30x-cheaper-meta-purchases/boont-creative-studio-ad-versions-calendar-make-more.webp",
                "alt": "Une publicité Boont dans Creative Studio de Checkgrow, « Mislis da vozis bez greske ? Boont Izazov krece », avec ses versions et des options pour la placer dans le calendrier comme brouillon de publication, la télécharger, créer des variantes ou la modifier en décrivant ce qui doit changer",
                "width": 2000,
                "height": 1245
              },
              "caption": "Une publicité Boont dans Creative Studio, avec ses versions et ce que l’équipe peut en faire ensuite."
            },
            {
              "type": "p",
              "text": "Chaque image garde son historique. Demandez une modification, comme un nouveau titre ou une autre position du logo, et Checkgrow crée une nouvelle version sans écraser l’ancienne. Quand une image est prête, un clic suffit pour la placer dans le Calendrier comme brouillon de publication à valider, la télécharger à la bonne taille ou en faire le point de départ de la série suivante avec « Créer des variantes ». L’envoi direct d’une image dans une campagne active arrive bientôt."
            }
          ]
        },
        {
          "label": "Ce que Checkgrow a trouvé",
          "title": "Un meilleur suivi, et une meilleure campagne",
          "blocks": [
            {
              "type": "p",
              "text": "Une fois les deux campagnes lancées, le graphique quotidien d’Insights a montré le moment exact où Meta a commencé à voir les ventes. Pendant trois semaines, Meta n’avait enregistré aucune conversion. La première est apparue le lendemain du lancement de CheckGrow Conversion, et dès lors les deux campagnes en ont enregistré."
            },
            {
              "type": "figure",
              "variant": "wide",
              "image": {
                "src": "/success-stories/boont-30x-cheaper-meta-purchases/boont-insights-meta-cost-vs-conversions-tracking.webp",
                "alt": "Graphique Checkgrow Insights des dépenses Meta quotidiennes face aux conversions pour Boont : les conversions restent à zéro pendant trois semaines, puis la première apparaît le lendemain du lancement de la nouvelle campagne Checkgrow, et les conversions continuent d’augmenter",
                "width": 1254,
                "height": 438
              },
              "caption": "Dépenses Meta quotidiennes et conversions de Boont, dans Checkgrow Insights. La première conversion apparaît le lendemain du lancement de la nouvelle campagne."
            },
            {
              "type": "p",
              "text": "Le suivi expliquait une partie de l’écart, mais pas tout. Les deux campagnes étaient construites différemment, et le public y réagissait différemment. La nouvelle campagne affichait un taux de clics de 1,39 % contre 0,56 %, à 0,30 € le clic contre 0,95 € : avec un budget comparable, des audiences plus proches de l’achat et des publicités écrites pour elles ont apporté trois fois plus de clics, 2 322 contre 761."
            }
          ]
        },
        {
          "label": "Les résultats",
          "title": "30 fois moins cher au départ, deux fois plus de conversions en parallèle",
          "blocks": [
            {
              "type": "stats",
              "variant": "results",
              "items": [
                {
                  "value": "30x",
                  "label": "moins cher par achat dans les premiers jours de la nouvelle campagne : 70,85 € contre 2 121,05 €",
                  "big": true
                },
                {
                  "value": "10 contre 5",
                  "label": "conversions quand les deux campagnes sont comparées sur les mêmes jours, pour 694,50 € contre 722,04 €"
                },
                {
                  "value": "69,45 €",
                  "label": "de coût par conversion pour la nouvelle campagne sur ces jours, contre 144,41 €"
                }
              ]
            },
            {
              "type": "p",
              "text": "Dans ses premiers jours, la nouvelle campagne a généré 3 achats pour 212,56 €, soit 70,85 € l’unité. La campagne existante de Boont avait enregistré 1 achat pour 2 121,05 € sur ses 30 jours précédents : un coût par achat 30 fois plus élevé."
            },
            {
              "type": "p",
              "text": "Boont a examiné cette comparaison avec nous, et nous avons aussi comparé les deux campagnes sur exactement les mêmes jours dans Insights. Là, où une conversion correspond à un achat, un lead ou une inscription que Meta attribue à la publicité, la nouvelle campagne a enregistré 10 conversions contre 5, pour 694,50 € contre 722,04 €. Chaque conversion a coûté 69,45 € au lieu de 144,41 € : le seuil que chaque vente doit franchir pour rentabiliser sa publicité a été divisé par deux."
            },
            {
              "type": "p",
              "text": "Le signal le plus net est venu des Annonces gagnantes d’Insights, qui classent chaque publicité selon les conversions apportées et expliquent chacune par rapport aux autres. En quelques jours, la publicité principale de la nouvelle campagne, la publicité auto « Voziš bez štete, plaćaš manje », s’est hissée au rang de n° 1 sur l’ensemble du compte : 9 conversions à 79,88 € chacune, 50 % de toutes les conversions, avec un taux de clics de 1,37 %. La meilleure publicité de la campagne existante de Boont arrivait deuxième, avec 4 conversions à 142,79 € chacune et 22 % du total."
            },
            {
              "type": "figure",
              "variant": "wide",
              "image": {
                "src": "/success-stories/boont-30x-cheaper-meta-purchases/boont-insights-winning-ads-meta-conversions.webp",
                "alt": "Annonces gagnantes de Checkgrow Insights pour Boont : la publicité de la nouvelle campagne Checkgrow classée gagnante n° 1 avec 9 conversions à 79,88 € par conversion, 50 % des conversions et un taux de clics de 1,37 %, devant la publicité existante de Boont, n° 2 avec 4 conversions à 142,79 € et 22 % des conversions, chacune avec les boutons « Ouvrir le visuel » et « Générer une annonce similaire »",
                "width": 1852,
                "height": 902
              },
              "caption": "La publicité de la nouvelle campagne, annonce gagnante n° 1 du compte Boont, dans les Annonces gagnantes de Checkgrow Insights."
            },
            {
              "type": "p",
              "text": "Repérer la gagnante n’est que la moitié du travail. À côté de chaque annonce gagnante figure « Générer une annonce similaire », qui renvoie la publicité dans Creative Studio comme point de départ d’une nouvelle série. La publicité qui convertit le mieux devient le brief de la série suivante, en quelques clics : la campagne continue d’apprendre au lieu d’attendre le prochain cycle créatif."
            },
            {
              "type": "p",
              "text": "Deux réserves, en toute transparence. Le facteur 30 compare les premiers jours de la nouvelle campagne à un mois de la campagne existante, une période où Meta ne voyait pas encore toutes les ventes de Boont. Et il s’agit des 11 premiers jours de résultats : Meta peut encore ajouter des conversions attribuées tardivement. En parallèle, la nouvelle campagne a tout de même enregistré deux fois plus de conversions, pour un coût unitaire inférieur à la moitié."
            }
          ]
        }
      ],
      "statement": {
        "text": "Les résultats de Boont tiennent à plusieurs corrections à la fois : un suivi capable de voir les ventes, une configuration différente, de nouvelles créations et des audiences plus proches de l’achat. Dans ses premiers jours, la nouvelle campagne a généré des achats pour un trentième du coût, et en parallèle elle a enregistré deux fois plus de conversions, chacune pour moins de la moitié du coût.",
        "cite": "Checkgrow"
      },
      "faq": [
        {
          "q": "Pourquoi mes publicités Meta n’affichent-elles pas les ventes enregistrées sur mon site ?",
          "a": "Généralement parce que le signal de conversion du site n’arrive pas jusqu’à Meta, qui ne peut donc pas attribuer les achats aux publicités qui les ont générés. Checkgrow Insights lit Google Analytics et Meta côte à côte, ce qui rend l’écart visible : le site de Boont a enregistré 294 paiements finalisés en un mois, alors que Meta n’en rapportait aucun pour sa campagne."
        },
        {
          "q": "Comment Checkgrow Insights détecte-t-il les problèmes de suivi ?",
          "a": "Insights réunit Google Analytics, Meta Ads et Google Ads au même endroit et compare ce que chacun enregistre, avec des synthèses rédigées et des graphiques comme les dépenses quotidiennes face aux conversions. Quand les chiffres divergent, par exemple des ventes sur le site mais aucune conversion dans le compte publicitaire, Insights le signale avant que des décisions budgétaires ne soient prises sur des données incomplètes."
        },
        {
          "q": "Comment tester une nouvelle campagne Meta sans arrêter celle qui tourne ?",
          "a": "Lancez la nouvelle campagne à côté de l’existante et comparez-les sur les mêmes jours, avec la même définition de la conversion. Le Smart Report Publicité de Checkgrow place les campagnes côte à côte avec les dépenses, les conversions, le coût par conversion, le taux de clics et le coût par clic. Le test de Boont a montré 10 conversions contre 5, pour un coût unitaire divisé par deux."
        },
        {
          "q": "Comment une compagnie d’assurance peut-elle créer ses visuels publicitaires avec l’IA ?",
          "a": "Avec Creative Studio de Checkgrow, l’équipe décrit son besoin et obtient des publicités créées à partir de sa propre marque, de ses pages produits et de ses photos, dans sa langue et aux formats qu’exige chaque canal. Chaque modification crée une nouvelle version, et une image finalisée peut être programmée comme publication sur les réseaux sociaux ou servir de base à des variantes. C’est ainsi que Boont a généré ses publicités d’assurance auto en croate."
        },
        {
          "q": "Comment savoir quelle publicité convertit le mieux, et en créer d’autres sur le même modèle ?",
          "a": "Les Annonces gagnantes de Checkgrow Insights classent chaque publicité selon les conversions apportées, avec ses dépenses, son coût par conversion, son taux de clics et sa part de l’ensemble des conversions. Un clic sur « Générer une annonce similaire » renvoie la gagnante dans Creative Studio pour lancer la série suivante. La nouvelle publicité de Boont s’est hissée au rang de n° 1 avec 50 % de toutes les conversions."
        },
        {
          "q": "Que sont les audiences similaires et de remarketing, et quand sont-elles utiles ?",
          "a": "Une audience similaire (lookalike) trouve de nouvelles personnes qui ressemblent à vos acheteurs actuels ; une audience de remarketing touche les personnes qui ont déjà visité votre site. Les deux sont généralement plus proches de l’achat que les audiences larges. La campagne de Checkgrow pour Boont utilisait un ensemble de publicités de chaque type, et a obtenu un taux de clics de 1,39 % contre 0,56 % pour le ciblage large."
        },
        {
          "q": "Comment comparer équitablement deux campagnes publicitaires ?",
          "a": "Comparez-les sur les mêmes jours, avec la même définition de la conversion et le même suivi, et regardez le coût par conversion autant que le volume. Les premiers résultats et les conversions attribuées tardivement sont à lire avec prudence. Le cas de Boont montre les deux lectures : un écart d’un facteur 30 dans les premiers jours, et deux fois plus de conversions, chacune pour moins de la moitié du coût, sur une même période."
        },
        {
          "q": "Checkgrow peut-il aider les assureurs et les sociétés de services financiers à vendre en ligne ?",
          "a": "Oui. Les entreprises qui vendent des contrats ou des produits financiers en ligne dépendent d’un suivi des conversions fiable et d’une acquisition payante efficace. Checkgrow connecte l’analytics de leur site et leurs comptes publicitaires, repère les ventes qui ne sont pas attribuées et aide à construire et à mesurer des campagnes qui ciblent des personnes plus proches de l’achat, comme il l’a fait pour l’assurance auto numérique de Boont."
        }
      ],
      "footnote": "Chiffres issus de l’espace de travail Checkgrow de Boont (Insights, Meta), du 12 septembre au 12 octobre 2026. Chiffres de dépenses et de coûts publiés avec l’accord de Boont."
    },
    {
      "slug": "barner-croatia-launch-purchases-up-160",
      "company": "Barner",
      "draft": false,
      "title": "Comment Barner s’est lancé en Croatie grâce au marketing IA : des achats en hausse de 160,6 % en un mois",
      "description": "Comment Barner a lancé ses lunettes pour écrans en Croatie avec Checkgrow : veille concurrentielle, 423 créations publicitaires générées par IA et un seul tunnel de conversion connecté. Achats en hausse de 160,6 % en un mois.",
      "kicker": "Lunetterie, Croatie",
      "publishedAt": "2026-10-14",
      "heroStats": [
        {
          "value": "357",
          "label": "achats en un mois, en hausse de 160,6 % par rapport à la période précédente"
        },
        {
          "value": "+119 %",
          "label": "de nouveaux visiteurs : 10 290 premières visites contre 4 700 sur la période précédente"
        }
      ],
      "features": [
        "Centre de connaissances",
        "Réseaux sociaux",
        "Concurrents",
        "Campagnes",
        "Creative Studio",
        "Insights",
        "Assistant IA"
      ],
      "hero": {
        "src": "/success-stories/barner-croatia-launch-purchases-up-160/barner-screen-glasses-tortoiseshell.webp",
        "alt": "Un homme ajuste des lunettes pour écrans Barner rondes à monture écaille",
        "width": 1080,
        "height": 680
      },
      "clientMark": "BARNER",
      "about": {
        "summary": "Une marque de lunettes pour écrans, désormais présente en Croatie avec sa propre boutique en ligne.",
        "facts": [
          {
            "label": "Secteur",
            "value": "Lunetterie, e-commerce"
          },
          {
            "label": "Localisation",
            "value": "Croatie"
          },
          {
            "label": "Marché",
            "value": "Consommateurs croates"
          },
          {
            "label": "Période couverte",
            "value": "Du 2 septembre au 2 octobre 2026"
          }
        ]
      },
      "lead": "Barner fabrique des lunettes pour les personnes qui passent leurs journées devant des écrans. Quand la marque a décidé de se lancer en Croatie en 2026, elle avait une nouvelle boutique en ligne, un produit clair et aucune audience locale. Un mois après avoir piloté son lancement avec Checkgrow, la boutique enregistrait 357 achats, 160,6 % de plus que le mois précédent, et le nombre de nouveaux visiteurs avait plus que doublé. Voici comment l’équipe y est parvenue, fonctionnalité par fonctionnalité.",
      "takeaways": [
        "Barner a constitué le cerveau de son entreprise dans le Centre de connaissances de Checkgrow et connecté Google Analytics, Meta, Google Ads et Instagram : chaque campagne, chaque création et chaque réponse de l’IA partait ainsi des mêmes données.",
        "Le module Concurrents de Checkgrow a réuni dans une seule vue les publicités et les réseaux sociaux de chaque concurrent : 20 marques suivies, dont 15 faisaient de la publicité, pour environ 1 000 annonces actives.",
        "Creative Studio a généré 423 créations publicitaires en croate, dont 395 sont parties directement dans les campagnes Meta et Google Ads de Barner.",
        "Insights a réuni Meta, Google Ads et Google Analytics dans un seul tunnel de conversion, et l’Assistant IA répondait aux questions de performance en une trentaine de secondes.",
        "Sur le mois clos le 2 octobre 2026, les achats ont progressé de 160,6 %, à 357, et les nouveaux visiteurs de 119 %, à 10 290."
      ],
      "keywords": [
        "plateforme marketing IA",
        "lancement sur un nouveau marché",
        "croissance e-commerce",
        "veille publicitaire concurrentielle",
        "créations publicitaires IA",
        "publicité Meta",
        "Google Ads",
        "attribution marketing",
        "assistant marketing IA",
        "Croatie",
        "lunettes pour écran",
        "Barner",
        "Checkgrow"
      ],
      "sections": [
        {
          "label": "Le défi",
          "title": "Lancer des lunettes pour écrans sur un marché déjà bien fourni",
          "blocks": [
            {
              "type": "p",
              "text": "Barner est arrivé en Croatie sans aucun historique. Personne ne cherchait encore son nom, et le marché de la lunetterie était déjà encombré de marques de mode, de spécialistes des lunettes de soleil et d’opticiens locaux, dont beaucoup faisaient de la publicité tous les jours."
            },
            {
              "type": "p",
              "text": "Le produit était prêt. Ce que l’équipe ne connaissait pas encore, c’était le marché : qui d’autre vendait, ce que ces acteurs disaient, et quels canaux amèneraient les premiers acheteurs sur une boutique en ligne dont personne n’avait entendu parler. Et comme la plupart des équipes de lancement, elle avait plus de travail que de bras, éparpillé entre plus d’outils que quiconque n’avait envie d’en ouvrir."
            }
          ]
        },
        {
          "label": "Cerveau de l’entreprise",
          "title": "D’abord, apprendre à Checkgrow tout ce qu’il faut savoir sur Barner",
          "blocks": [
            {
              "type": "p",
              "text": "Le lancement a commencé dans le Centre de connaissances, le cerveau de l’entreprise dans Checkgrow. Les produits, les audiences, le ton de la marque et l’offre de Barner y ont été saisis une fois, en détail. Dès lors, tout ce que Checkgrow produisait, du plan de campagne aux textes publicitaires en passant par les réponses de l’Assistant IA, partait des faits propres à Barner plutôt que d’une page blanche."
            },
            {
              "type": "p",
              "text": "Puis sont venus les comptes. Barner a connecté Google Analytics, Meta et Google Ads, et relié son profil Instagram dans Réseaux sociaux. Chaque connexion se fait en quelques clics, et ensemble elles ont changé ce que le cerveau de l’entreprise pouvait faire : il ne se contentait plus de décrire l’activité, il voyait le trafic, les publicités et les ventes de Barner en temps réel."
            }
          ]
        },
        {
          "label": "Veille concurrentielle",
          "title": "Voir les publicités de chaque concurrent avant de dépenser un euro",
          "blocks": [
            {
              "type": "p",
              "text": "Le cerveau en place, l’équipe s’est tournée vers le marché. Dans Concurrents, la recherche par IA de Checkgrow a cartographié les 20 marques et opticiens présents sur le créneau de Barner, puis a continué à les suivre. La première vue a été révélatrice : 15 d’entre eux faisaient de la publicité, avec environ 1 000 annonces actives au total. D.Franklin et Hawkers diffusaient chacun 100 publicités Meta actives, Meller 99 et Kaleos 87, tandis que MÓ concentrait ses efforts sur LinkedIn."
            },
            {
              "type": "figure",
              "variant": "narrow",
              "image": {
                "src": "/success-stories/barner-croatia-launch-purchases-up-160/barner-competitors-ai-research.webp",
                "alt": "Le module Concurrents de Checkgrow, vue Qui fait de la publicité : 20 concurrents suivis, 15 qui font de la publicité et environ 1 000 annonces actives, avec le nombre de publicités LinkedIn et Meta de COTTET, D.Franklin, General Optica, Hawkers, KALEOS, Meller, Miller & Marc et MÓ",
                "width": 916,
                "height": 1160
              },
              "caption": "Qui fait de la publicité sur le marché de Barner, dans le module Concurrents de Checkgrow, le 2 octobre 2026."
            },
            {
              "type": "p",
              "text": "Pour la première fois, Barner pouvait voir toutes les publicités de ses concurrents au même endroit, à côté de leurs réseaux sociaux : abonnés, croissance et publications les plus performantes. Et la vue restait à jour. Quand Optika Anda est passé de 13 à 31 publicités Meta actives fin septembre, et que General Optica en a ajouté 7 en une seule journée, l’équipe l’a vu dans la semaine, et non des mois plus tard dans une présentation. La vue montrait aussi où Barner se distinguait déjà : sur LinkedIn, la marque se classait 4e des 10 marques suivies, 25,3 % au-dessus de la médiane."
            }
          ]
        },
        {
          "label": "Créations à grande échelle",
          "title": "Plus de 400 créations publicitaires générées par IA, rédigées en croate et envoyées directement dans les campagnes",
          "blocks": [
            {
              "type": "p",
              "text": "Connaître le marché a rendu le brief facile à rédiger. Dans Campagnes, Checkgrow a planifié le lancement : Barner Launch - Aug 2026 a démarré sur Instagram et Google Ads le 27 juillet 2026, et une campagne d’influence l’a rejoint sur Meta à partir du 8 septembre."
            },
            {
              "type": "p",
              "text": "Creative Studio a ensuite fait ce qu’une petite équipe n’aurait jamais pu faire à la main. À partir de la marque, des produits et des audiences du cerveau de l’entreprise, il a généré 423 créations publicitaires pour Barner, rédigées en croate et dimensionnées pour chaque emplacement. Des accroches comme « Predugo si pred ekranom ? Zaštiti svoj vid » (« Trop longtemps devant un écran ? Protégez vos yeux ») parlaient directement aux personnes pour qui Barner fabrique ses lunettes, et une offre simple de 30 % avec le code ALL30 leur donnait une raison d’essayer."
            },
            {
              "type": "figure",
              "variant": "wide",
              "image": {
                "src": "/success-stories/barner-croatia-launch-purchases-up-160/barner-creative-studio-ai-meta-ad-creatives-croatian.webp",
                "alt": "Creative Studio de Checkgrow dans la campagne de Barner : des créations publicitaires Meta en croate générées par IA et approuvées pour les lunettes pour écrans Barner, chacune avec l’offre de 30 % de réduction ALL30, un bouton d’achat et son titre",
                "width": 2000,
                "height": 1073
              },
              "caption": "Créations Meta en croate approuvées, générées dans Creative Studio au sein de la campagne de Barner."
            },
            {
              "type": "p",
              "text": "Sur ces créations, 395 ont été approuvées et envoyées dans les campagnes depuis le même écran, sans export, sans nouveau téléversement et sans reconstruire les publicités dans un autre outil. Comme chaque création restait liée à ses résultats, le reporting orientait la série suivante : les optimisations de l’IA montraient quelles publicités convertissaient, et ce sont celles-là que l’équipe a déclinées. Créer, lancer, apprendre, améliorer : tout tient dans une même boucle."
            },
            {
              "type": "stats",
              "variant": "findings",
              "items": [
                {
                  "value": "423",
                  "label": "créations publicitaires générées par IA pour Barner dans Creative Studio"
                },
                {
                  "value": "395",
                  "label": "approuvées et envoyées directement dans les campagnes Meta et Google Ads de Barner"
                }
              ]
            }
          ]
        },
        {
          "label": "Suivi et KPI",
          "title": "Un seul tunnel, de la première impression à l’achat",
          "blocks": [
            {
              "type": "p",
              "text": "Avant Checkgrow, la question « est-ce que ça marche ? » voulait dire ouvrir trois plateformes et réconcilier des chiffres qui ne concordaient jamais tout à fait. Dans Insights, Meta, Google Ads et Google Analytics forment un seul tunnel de conversion : tout le parcours client se lit de haut en bas."
            },
            {
              "type": "p",
              "text": "En haut, les publicités Meta ont généré 3,8 millions d’impressions et 33 600 clics, et Google Ads 605 700 impressions et 7 727 clics. Au milieu, les visiteurs ont parcouru des listes de produits 86 765 fois et ouvert des fiches produits 25 039 fois. En bas, les achats, et un clic suffisait pour voir d’où ils venaient."
            },
            {
              "type": "figure",
              "variant": "wide",
              "image": {
                "src": "/success-stories/barner-croatia-launch-purchases-up-160/barner-insights-conversion-funnel-attribution.webp",
                "alt": "Le tunnel de conversion de Barner dans Checkgrow Insights : impressions et clics Meta et Google Ads en haut du tunnel, vues de produits au milieu, achats en bas, et sources des achats par session : ventes catalogue sur Instagram payant 39,5 %, direct 13,2 %, Performance Max 11,1 %",
                "width": 1596,
                "height": 1150
              },
              "caption": "Le tunnel de Barner et les sources de ses achats dans Checkgrow Insights."
            },
            {
              "type": "p",
              "text": "Ce clic a tranché la question dont débat chaque équipe de lancement. Par session, la campagne de ventes catalogue sur Instagram payant a apporté le plus d’achats, 39,5 %, devant les visites directes avec 13,2 % et la campagne Performance Max de Google avec 11,1 %. Au total, 151 achats venaient d’une campagne et 92 sans campagne. Insights explique même pourquoi deux chiffres différents peuvent être justes tous les deux : l’attribution par session indique quelle visite a converti, l’attribution au premier utilisateur indique quel canal a amené le client la première fois."
            }
          ]
        },
        {
          "label": "Assistant IA",
          "title": "Interroger les données plutôt que de fouiller dedans",
          "blocks": [
            {
              "type": "p",
              "text": "Une fois tout connecté, l’équipe a cessé de construire des rapports pour répondre à ses questions : elle les a posées. Début octobre, quelqu’un a tapé une question simple dans l’Assistant IA : quelles publicités convertissent le mieux sur Meta ?"
            },
            {
              "type": "p",
              "text": "Une trentaine de secondes plus tard, la réponse est arrivée, avec un tableau. Sur les 30 jours du 7 septembre au 6 octobre, Brad Offer 34,30 était la publicité Meta la plus solide : 13 conversions pour 736,11 €, le coût par conversion le plus bas parmi les publicités au volume significatif, à 56,62 €, et le chiffre d’affaires le plus élevé, 679,07 €. Tortoise Offer 34,30 a apporté le plus de conversions, 16, mais à 68,76 € chacune."
            },
            {
              "type": "figure",
              "variant": "wide",
              "image": {
                "src": "/success-stories/barner-croatia-launch-purchases-up-160/barner-ai-assistant-best-converting-meta-ads.webp",
                "alt": "L’Assistant IA de Checkgrow répondant à la question « Which ads are converting the best in Meta » : un tableau des meilleures publicités Meta de Barner par conversions, dépenses, coût par conversion, taux de clics et chiffre d’affaires, avec en tête Brad Offer 34,30",
                "width": 1380,
                "height": 1012
              },
              "caption": "L’Assistant IA répond à une question de performance à partir des données Meta connectées de Barner, en octobre 2026."
            },
            {
              "type": "p",
              "text": "Pas d’export, pas de tableur, pas d’attente du rapport hebdomadaire. La même conversation peut faire intervenir les concurrents, les créations ou le tunnel, car l’Assistant IA répond à partir du cerveau de l’entreprise de Barner et de ses comptes connectés, et non à partir de l’internet ouvert. La revue de performance devient une conversation."
            },
            {
              "type": "stats",
              "variant": "findings",
              "items": [
                {
                  "value": "56,62 €",
                  "label": "coût par conversion le plus bas avec un volume significatif : Brad Offer 34,30, du 7 septembre au 6 octobre 2026"
                },
                {
                  "value": "679,07 €",
                  "label": "de chiffre d’affaires pour Brad Offer 34,30 sur les mêmes 30 jours, le plus élevé de toutes les publicités Meta"
                },
                {
                  "value": "16",
                  "label": "conversions pour Tortoise Offer 34,30, le plus gros volume"
                }
              ]
            }
          ]
        },
        {
          "label": "Ce que Checkgrow a trouvé",
          "title": "Instagram a attiré la foule, la boutique l’a convertie",
          "blocks": [
            {
              "type": "p",
              "text": "Une fois les comptes Instagram et Meta de Barner connectés, la répartition par canal est apparue clairement en quelques jours, et les sessions par canal n’étaient qu’à un clic dans Insights. Instagram était le moteur du lancement : 9 545 sessions, dont 6 966 issues des publicités payantes, devant Google avec 4 143 et les visites directes avec 3 444. Instagram payant a apporté à lui seul 32 198 utilisateurs, et la recherche payante Google 16 186."
            },
            {
              "type": "p",
              "text": "La recherche a fait son propre travail, plus discret. Quand les internautes croates cherchaient ce nouveau nom, l’annonce Google « Barner je stigao u Hrvatsku » (« Barner est arrivé en Croatie ») les attendait, et elle a converti 13 fois avec un taux de clics de 11,82 %."
            },
            {
              "type": "stats",
              "variant": "findings",
              "items": [
                {
                  "value": "9 545",
                  "label": "sessions Instagram, dont 6 966 issues des publicités payantes"
                },
                {
                  "value": "32 198",
                  "label": "utilisateurs apportés par Instagram payant, devant la recherche payante Google avec 16 186"
                },
                {
                  "value": "11,82 %",
                  "label": "de taux de clics sur l’annonce de recherche de marque, avec 13 conversions"
                }
              ]
            }
          ]
        },
        {
          "label": "Les résultats",
          "title": "Achats en hausse de 160,6 %, nouveaux visiteurs en hausse de 119 %",
          "blocks": [
            {
              "type": "p",
              "text": "Un mois après le lancement, les chiffres ont confirmé ce que l’équipe avait vu se construire jour après jour. Entre le 2 septembre et le 2 octobre 2026, la boutique en ligne de Barner a enregistré 357 achats, soit 160,6 % de plus que les 137 du mois précédent. Le nombre de nouveaux visiteurs a plus que doublé, de 4 700 à 10 290, en hausse de 119 %."
            },
            {
              "type": "stats",
              "variant": "results",
              "items": [
                {
                  "value": "357",
                  "label": "achats, en hausse de 160,6 % par rapport à la période précédente"
                },
                {
                  "value": "+119 %",
                  "label": "de nouveaux visiteurs : 10 290 premières visites contre 4 700"
                },
                {
                  "value": "69 190",
                  "label": "pages vues, et 86 765 vues de listes de produits"
                }
              ]
            },
            {
              "type": "p",
              "text": "Le jour le plus actif a été le 29 septembre, avec 14 809 événements sur le site, et le vendredi est devenu le meilleur jour de la semaine. La campagne de lancement a enregistré à elle seule 316 achats au 2 octobre. Smart Reporting résume tout cela automatiquement : l’équipe lit le mois en une minute au lieu de construire le rapport."
            },
            {
              "type": "figure",
              "variant": "wide",
              "image": {
                "src": "/success-stories/barner-croatia-launch-purchases-up-160/barner-smart-reporting-new-visitors-119.webp",
                "alt": "Smart Reporting de Checkgrow pour Barner : Instagram payant en première source de trafic, nouveaux visiteurs en hausse de 119 % avec 10 290 premières visites contre 4 700, pic d’activité le 29 septembre avec 14 809 événements, principaux événements et sessions par canal, avec Instagram en tête (9 545)",
                "width": 1796,
                "height": 1084
              },
              "caption": "Nouveaux visiteurs en hausse de 119 % et sessions par canal, dans Smart Reporting de Checkgrow."
            }
          ]
        }
      ],
      "statement": {
        "text": "Barner est arrivé en Croatie face à 20 concurrents et environ 1 000 publicités actives, avec une boutique en ligne toute neuve et aucune notoriété locale. Checkgrow a donné à l’équipe un seul endroit pour comprendre le marché, produire les créations, piloter les campagnes et lire les résultats, et un mois plus tard, la boutique enregistrait 357 achats, contre 137 auparavant.",
        "cite": "Checkgrow"
      },
      "faq": [
        {
          "q": "Comment une marque e-commerce peut-elle se lancer dans un nouveau pays avec Checkgrow ?",
          "a": "En pilotant tout le lancement depuis un seul espace de travail Checkgrow. Barner a constitué le cerveau de son entreprise dans le Centre de connaissances, connecté Google Analytics, Meta, Google Ads et Instagram, analysé les publicités de chaque concurrent dans Concurrents, généré ses créations publicitaires dans Creative Studio et suivi les résultats dans Insights. Au premier mois de son lancement en Croatie, les achats ont progressé de 160,6 % et les nouveaux visiteurs de 119 %."
        },
        {
          "q": "Qu’est-ce que le cerveau de l’entreprise, et pourquoi compte-t-il pour le marketing IA ?",
          "a": "Le cerveau de l’entreprise est une base structurée de tout ce qui rend votre activité unique : produits, audiences, ton de la marque, offres et objectifs. Dans Checkgrow, il se trouve dans le Centre de connaissances et alimente chaque fonctionnalité d’IA : les plans de campagne, les textes publicitaires et les réponses de l’Assistant IA reposent sur vos propres faits plutôt que sur des suppositions génériques. Connecter des comptes comme Google Analytics, Meta et Google Ads ajoute à ce contexte des données de performance en temps réel."
        },
        {
          "q": "Quels comptes et outils Checkgrow peut-il connecter ?",
          "a": "Checkgrow s’intègre à Meta (publicités Facebook et Instagram), Google Ads, Google Analytics, LinkedIn, Instagram et Notion, ainsi qu’à des workflows d’automatisation. Une fois connectés, leurs données arrivent dans un seul espace de travail : Insights lit ensemble le trafic, les publicités et les conversions, et l’Assistant IA peut répondre à des questions qui les croisent tous."
        },
        {
          "q": "Comment Checkgrow suit-il les publicités et les réseaux sociaux des concurrents ?",
          "a": "Dans Concurrents, la recherche par IA de Checkgrow suit les marques que vous choisissez et affiche leurs publicités actives sur Meta et LinkedIn, leurs abonnés et leur croissance sur les réseaux sociaux, et leurs publications les plus performantes, avec les thèmes, les mots-clés et l’actualité. Barner a ainsi suivi 20 concurrents : environ 1 000 publicités actives en une seule vue, et des changements repérés dans la semaine, comme un concurrent qui fait plus que doubler ses publicités actives."
        },
        {
          "q": "Comment une petite équipe marketing peut-elle produire des centaines de créations publicitaires avec l’IA ?",
          "a": "Avec Creative Studio, qui génère des créations publicitaires à partir de la marque, des produits et des audiences du cerveau de votre entreprise, dans les langues et les formats qu’exige chaque canal. Votre équipe les relit et les approuve, puis les envoie directement dans la campagne, sans reconstruire les publicités dans un autre outil. Barner a généré 423 créations en croate et en a envoyé 395 dans ses campagnes Meta et Google Ads, avant de s’appuyer sur le reporting IA pour décliner les publicités qui convertissaient."
        },
        {
          "q": "Comment voir quelles publicités et quels canaux génèrent vraiment des achats ?",
          "a": "Checkgrow Insights réunit Meta, Google Ads et Google Analytics dans un seul tunnel de conversion, des impressions et des clics en haut jusqu’aux achats en bas, et montre d’où vient chaque conversion. Il distingue l’attribution par session, la visite au cours de laquelle l’achat a eu lieu, de l’attribution au premier utilisateur, le canal qui a amené le client la première fois, pour que les deux chiffres soient lus correctement."
        },
        {
          "q": "Que peut-on demander à l’Assistant IA de Checkgrow ?",
          "a": "Tout ce qui concerne votre entreprise et ses performances : quelles publicités convertissent le mieux, comment ce mois se compare au précédent, ce qu’un concurrent a lancé cette semaine ou quelles créations produire ensuite. L’Assistant IA répond à partir du cerveau de votre entreprise et de vos comptes connectés, pas de l’internet ouvert. Quand Barner lui a demandé quelles publicités convertissaient le mieux sur Meta, il a renvoyé en 33 secondes environ un tableau de ses meilleures publicités, avec les dépenses, les conversions, le coût par conversion, le taux de clics et le chiffre d’affaires."
        },
        {
          "q": "En combien de temps une entreprise peut-elle voir des résultats avec Checkgrow ?",
          "a": "Cela dépend du marché, du budget et de l’offre, et aucune plateforme ne peut promettre un chiffre. La mise en place du cerveau de l’entreprise et la connexion des comptes viennent en premier ; la veille concurrentielle et les créations peuvent suivre immédiatement. Dans le cas de Barner, le premier mois complet du lancement en Croatie affichait déjà des achats en hausse de 160,6 % et des nouveaux visiteurs en hausse de 119 % par rapport à la période précédente."
        }
      ],
      "footnote": "Chiffres issus de l’espace de travail Checkgrow de Barner, relevés le 2 octobre 2026. La réponse de l’Assistant IA couvre la période du 7 septembre au 6 octobre 2026."
    },
    {
      "slug": "wespa-2028-leads-in-a-month",
      "company": "WESPA",
      "draft": false,
      "title": "Comment WESPA, espace de coworking et d’événements à Zagreb, a capté 2 028 leads grâce au marketing IA",
      "description": "Comment WESPA, espace de coworking et d’événements à Zagreb, a utilisé Checkgrow pour sa veille concurrentielle, l’audit de son site, ses contenus IA et ses tâches : 2 028 leads et 6 fois plus de conversations WhatsApp.",
      "kicker": "Coworking et événementiel, Croatie",
      "publishedAt": "2026-10-14",
      "heroStats": [
        {
          "value": "2 028",
          "label": "leads captés dans Checkgrow sur sept campagnes"
        },
        {
          "value": "+496 %",
          "label": "de conversations WhatsApp en un mois, de 99 à 590"
        }
      ],
      "features": [
        "Centre de connaissances",
        "Concurrents",
        "Réseaux sociaux",
        "Site web",
        "Campagnes",
        "Contenus",
        "Leads",
        "Tâches",
        "Insights"
      ],
      "hero": {
        "src": "/success-stories/wespa-2028-leads-in-a-month/wespa-hospitality-zagreb-live-music-event.webp",
        "alt": "WESPA Hospitality à Zagreb : un DJ et un saxophoniste en concert sous une lumière bleue lors d’un événement WESPA, avec le logo WESPA Hospitality",
        "width": 1800,
        "height": 1200
      },
      "clientMark": "",
      "about": {
        "summary": "Un opérateur de coworking, de bureaux et de lieux événementiels à Zagreb, avec des salles de réunion, un programme d’événements et une communauté en pleine croissance.",
        "facts": [
          {
            "label": "Secteur",
            "value": "Coworking, bureaux et événementiel"
          },
          {
            "label": "Localisation",
            "value": "Zagreb, Croatie"
          },
          {
            "label": "Marché",
            "value": "Entreprises et professionnels à Zagreb"
          },
          {
            "label": "Période couverte",
            "value": "Du 2 septembre au 2 octobre 2026"
          }
        ]
      },
      "lead": "WESPA exploite à Zagreb des espaces de coworking, des bureaux privatifs, des salles de réunion et des lieux événementiels, avec un programme d’événements et une communauté en pleine croissance. Les espaces et la communauté, WESPA les avait déjà. Ce qui lui manquait, c’était un flux régulier de nouvelles personnes intéressées : pour une visite, un poste de travail, une salle pour un atelier, un lieu pour une soirée. Avec son marketing piloté sur Checkgrow, WESPA a capté 2 028 leads au même endroit, et ses conversations WhatsApp ont été multipliées par six en un mois.",
      "takeaways": [
        "WESPA a constitué le cerveau de son entreprise dans le Centre de connaissances de Checkgrow et connecté Google Analytics, Meta, Google Ads et Instagram : chaque campagne partait ainsi des mêmes faits et des mêmes données.",
        "Les modules Concurrents et Réseaux sociaux ont suivi au même endroit les réseaux sociaux, la croissance et les publicités actives de neuf concurrents du coworking, et montré que le compte Instagram de WESPA se classait 2e sur 8 comptes locaux.",
        "Le module Site web a audité wespa.hr sous l’angle de la conversion, du SEO et de la visibilité dans l’IA, et le module Contenus a fait remonter des tendances du marché prêtes à devenir des publications et des articles en un clic.",
        "Le module Tâches a transformé tout cela en une liste de priorités recommandées par l’IA, tandis que cinq campagnes, une par offre, faisaient remonter chaque lead dans le module Leads de Checkgrow : 2 028 leads issus de sept campagnes.",
        "Tous canaux confondus, 26,8 % des visiteurs engagés ont converti en bas du tunnel, les conversations WhatsApp ont progressé de 496 % et les nouveaux visiteurs de 136 %."
      ],
      "keywords": [
        "marketing coworking",
        "marketing hôtellerie",
        "marketing lieu événementiel",
        "génération de leads",
        "espace de coworking Zagreb",
        "audit de conversion de site web",
        "SEO et GEO",
        "visibilité dans l’IA",
        "tendances de contenu",
        "tâches marketing IA",
        "tunnel marketing",
        "leads WhatsApp",
        "veille concurrentielle",
        "WESPA",
        "Checkgrow"
      ],
      "sections": [
        {
          "label": "Le défi",
          "title": "Beaucoup d’espace à vendre, et neuf concurrents qui vendent la même chose",
          "blocks": [
            {
              "type": "p",
              "text": "Le coworking est un marché où chacun promet les trois mêmes choses : flexibilité, communauté et bon café. WESPA offre plus qu’un poste de travail : ses espaces accueillent des shootings photo, des ateliers, des concerts et des fêtes d’entreprise. Mais à Zagreb, WESPA affrontait neuf autres opérateurs pour attirer les mêmes freelances, startups et entreprises, et certains investissaient massivement dans la publicité."
            },
            {
              "type": "figure",
              "variant": "wide",
              "image": {
                "src": "/success-stories/wespa-2028-leads-in-a-month/wespa-event-space-zagreb-catering-bar.webp",
                "alt": "L’espace événementiel de WESPA à Zagreb aménagé pour un événement d’entreprise : une longue table de traiteur garnie de canapés sous un lustre moderne, un bar rose éclairé et une piste de danse aux lumières disco",
                "width": 1800,
                "height": 1201
              },
              "caption": "L’espace événementiel de WESPA à Zagreb, aménagé pour une fête d’entreprise."
            },
            {
              "type": "p",
              "text": "La communauté de WESPA était déjà l’un de ses points forts, et son audience Instagram en témoignait. Mais des abonnés ne sont pas des leads. Toute la question était de transformer cette attention en conversations avec des personnes prêtes à réserver une visite, une salle de réunion, un poste de travail ou un lieu, et de savoir quel message les avait amenées."
            }
          ]
        },
        {
          "label": "Cerveau de l’entreprise",
          "title": "Partir de tout ce qui rend WESPA différent",
          "blocks": [
            {
              "type": "p",
              "text": "Le travail a commencé dans le Centre de connaissances, le cerveau de l’entreprise dans Checkgrow. Les espaces, abonnements, salles de réunion, événements et programme communautaire de WESPA y ont été décrits en détail, avec les audiences auxquelles chacun s’adresse. Le cerveau est aujourd’hui complet à 79 %, assez pour que chaque campagne et chaque texte partent de l’offre réelle de WESPA plutôt que d’un argumentaire générique sur le coworking."
            },
            {
              "type": "p",
              "text": "WESPA a ensuite connecté ses comptes : Google Analytics, Meta, Google Ads et son Instagram, @wespa.hr. Dans le Graphe de connaissances, tout converge autour de WESPA : d’un côté la connaissance de l’entreprise, avec sa marque, ses produits, ses personas, ses profils clients idéaux, ses cas d’usage, ses mots-clés SEO et sa stratégie de conversion ; de l’autre, le site web, les campagnes, les leads, les concurrents suivis, les ventes et les intégrations. Chaque fonctionnalité d’IA de Checkgrow s’appuie sur ce graphe, et c’est pourquoi les campagnes, les contenus et les recommandations qui ont suivi ressemblaient tous à WESPA."
            },
            {
              "type": "figure",
              "variant": "wide",
              "image": {
                "src": "/success-stories/wespa-2028-leads-in-a-month/wespa-knowledge-center-company-brain-knowledge-graph.webp",
                "alt": "Le Centre de connaissances de Checkgrow pour WESPA Spaces, à 79 % de Master Knowledge : le Graphe de connaissances relie WESPA à la connaissance de son entreprise (marque, produits, personas, profils clients idéaux, cas d’usage, mots-clés SEO, stratégie de conversion) et à son site web, ses campagnes, ses leads, les entreprises suivies, ses concurrents, ses ventes, ses intégrations et les mémoires de l’IA",
                "width": 2000,
                "height": 1073
              },
              "caption": "Le cerveau de l’entreprise de WESPA sous forme de Graphe de connaissances, dans le Centre de connaissances de Checkgrow."
            }
          ]
        },
        {
          "label": "Veille concurrentielle",
          "title": "Les réseaux sociaux et les publicités de chaque concurrent au même endroit",
          "blocks": [
            {
              "type": "p",
              "text": "Checkgrow s’est ensuite tourné vers l’extérieur. Dans Concurrents, WESPA suit dans un seul tableau les neuf opérateurs de coworking et d’espaces de travail qui lui font concurrence : leurs sites, leurs réseaux sociaux, la vitesse de croissance de leurs audiences, leur implantation et le nombre de publicités qu’ils diffusent. Une analyse mensuelle tient le tableau à jour : plus besoin de vérifier à la main neuf profils Instagram et deux bibliothèques publicitaires."
            },
            {
              "type": "figure",
              "variant": "wide",
              "image": {
                "src": "/success-stories/wespa-2028-leads-in-a-month/wespa-competitors-coworking-social-media-ads-tracking.webp",
                "alt": "Le module Concurrents de Checkgrow pour WESPA Spaces : neuf concurrents du coworking suivis, dont Regus, Impact Hub Zagreb, Instant Office, Rent24, Spaces, STIR UP, Coworking Labin, Terminal Zagreb et MatchBOX Coworking, avec leurs sites, leurs réseaux sociaux, la croissance de leurs abonnés, leur siège, le suivi automatique et leurs publicités LinkedIn et Meta actives",
                "width": 2000,
                "height": 1068
              },
              "caption": "Les neuf concurrents suivis par WESPA, avec la croissance de leurs réseaux sociaux et leurs publicités actives, dans le module Concurrents de Checkgrow."
            },
            {
              "type": "p",
              "text": "Le tableau a rendu le marché lisible d’un coup d’œil. Regus, le géant international, diffusait 98 publicités sur Meta et 45 sur LinkedIn, tandis que la plupart des opérateurs locaux ne faisaient presque pas de publicité : Instant Office avait 3 publicités Meta actives et Terminal Zagreb 1. La croissance des audiences racontait sa propre histoire : Instant Office progressait de 3,38 % et Coworking Labin de 1,91 %, tandis que Terminal Zagreb perdait des abonnés."
            },
            {
              "type": "p",
              "text": "Le module Réseaux sociaux a replacé l’Instagram de WESPA dans ce contexte, et le tableau était encourageant. Parmi les huit comptes locaux suivis, WESPA se classait 2e avec 5 000 abonnés, 172,9 % au-dessus de la médiane des concurrents (1 800), devant Rent24, MatchBOX Coworking Studio et Coworking Labin. Seul Spaces faisait mieux. WESPA n’avait pas besoin de bâtir une audience à partir de rien ; il lui fallait donner à son audience existante une raison de prendre contact."
            }
          ]
        },
        {
          "label": "Site web",
          "title": "Voir wespa.hr comme le voient les visiteurs, les moteurs de recherche et l’IA",
          "blocks": [
            {
              "type": "p",
              "text": "Les publicités ne fonctionnent que si le site convertit les personnes qu’elles lui envoient. Dans Site web, Checkgrow a réalisé un audit de conversion complet de wespa.hr, sur plusieurs pages, sur ordinateur et sur mobile, et l’a noté domaine par domaine : stratégie de conversion, marque et message, UX et UI, et conformité aux bonnes pratiques des entreprises de services. À côté se trouvent le SEO, le suivi et la visibilité dans l’IA, qui montre comment le site apparaît dans les moteurs de réponse IA autant que dans la recherche."
            },
            {
              "type": "figure",
              "variant": "wide",
              "image": {
                "src": "/success-stories/wespa-2028-leads-in-a-month/wespa-website-analysis-seo-geo-ai-visibility-conversion-audit.webp",
                "alt": "L’analyse Site web de Checkgrow pour wespa.hr : un score d’audit de conversion de 32 sur 100 avec des scores par domaine pour la stratégie de conversion, la marque et le message, l’UX et l’UI et l’adéquation au playbook, 5 problèmes qui bloquent les inscriptions, 7 gains rapides, une vérification du suivi côté serveur et de la conformité, et des onglets pour la visibilité dans l’IA, le SEO, le suivi et les concurrents",
                "width": 2000,
                "height": 1074
              },
              "caption": "L’analyse du site wespa.hr dans Checkgrow, avec la visibilité dans l’IA, le SEO et le suivi à côté."
            },
            {
              "type": "p",
              "text": "L’audit était franc, et c’est tout l’intérêt. Il a attribué au site une note de 32 sur 100 et dit exactement pourquoi : une bannière d’accueil sur mobile sans appel à l’action clair, un formulaire de contact à 11 champs et aucune FAQ pour répondre aux questions courantes. Il a aussi listé les priorités : 5 problèmes qui bloquent les inscriptions et 7 gains rapides, plus une vérification du suivi recommandant le balisage côté serveur. Pour WESPA, le site a cessé d’être une affaire d’intuition pour devenir une liste de corrections hiérarchisée."
            }
          ]
        },
        {
          "label": "Campagnes",
          "title": "Cinq campagnes, une pour chaque raison de pousser la porte",
          "blocks": [
            {
              "type": "p",
              "text": "Un espace de coworking vend plusieurs choses à la fois, et une publicité générique ne peut pas parler à tout le monde. Au lieu d’une campagne unique, Checkgrow en a donc planifié une par offre. La campagne de marque, « Work. Meet. Belong. WESPA. », a tourné sur Meta, rejointe par quatre autres : une pour les événements, une pour les bureaux et salles de réunion, une pour les abonnements de coworking et une pour le recrutement. Google Ads tournait en parallèle, pour capter les personnes qui cherchaient déjà."
            },
            {
              "type": "figure",
              "variant": "wide",
              "image": {
                "src": "/success-stories/wespa-2028-leads-in-a-month/wespa-coworking-zagreb-photo-shoot-creative-studio-space.webp",
                "alt": "Un shooting photo de mode dans l’espace créatif de WESPA à Zagreb : un photographe, un assistant lumière avec un flash à parapluie et une boîte à lumière, et un modèle devant un mur de plantes grimpantes",
                "width": 1800,
                "height": 1202
              },
              "caption": "Un shooting photo dans l’un des espaces créatifs de WESPA à Zagreb, l’une des offres mises en avant par ses campagnes."
            },
            {
              "type": "p",
              "text": "Comme chaque campagne partait du même cerveau de l’entreprise, chacune pouvait dire quelque chose de précis à son audience tout en gardant la voix de WESPA. Un fondateur qui cherche un bureau privatif et un freelance qui cherche un poste à la semaine pouvaient chacun voir une publicité écrite pour eux, par la même marque."
            }
          ]
        },
        {
          "label": "Contenus",
          "title": "Des contenus sur les tendances du marché, à un clic",
          "blocks": [
            {
              "type": "p",
              "text": "Une marque communautaire a besoin d’un flux régulier de sujets à publier. Dans Contenus, Checkgrow analyse chaque semaine les tendances qui façonnent le marché de WESPA, sur des mots-clés comme les espaces de coworking et les espaces événementiels en Europe, et classe chaque article selon sa pertinence pour l’activité de WESPA."
            },
            {
              "type": "figure",
              "variant": "wide",
              "image": {
                "src": "/success-stories/wespa-2028-leads-in-a-month/wespa-content-trends-coworking-market-ai-articles.webp",
                "alt": "Les tendances du module Contenus de Checkgrow pour WESPA Spaces : une sélection pour la marque avec 7 opportunités prêtes à réécrire, et 28 articles ciblés sur les espaces de coworking et les espaces événementiels en Europe, classés par pertinence, chacun avec les actions Voir et Réécrire",
                "width": 2000,
                "height": 1078
              },
              "caption": "Les tendances du marché pour WESPA dans le module Contenus de Checkgrow, classées par pertinence et prêtes à réécrire."
            },
            {
              "type": "p",
              "text": "Au lieu de partir d’une page blanche, l’équipe part du marché : un rapport selon lequel le marché du coworking devrait atteindre 17,07 milliards de dollars d’ici 2035, ou une analyse des villes européennes où les nomades numériques ont intérêt à s’installer. Un clic sur « Réécrire » transforme une tendance en publication ou en article dans la voix de WESPA, ancré dans le cerveau de son entreprise. Sept sélections pour la marque étaient prêtes à réécrire."
            }
          ]
        },
        {
          "label": "Leads",
          "title": "Tous les leads dans une seule liste, avec la campagne qui les a amenés",
          "blocks": [
            {
              "type": "p",
              "text": "Mener cinq campagnes n’est utile que si l’on peut les distinguer. Dans le module Leads de Checkgrow, chaque demande arrive dans une seule liste, étiquetée avec la campagne qui l’a amenée. Personne chez WESPA n’a eu à copier des contacts depuis Meta, à rapprocher des formulaires des publicités ou à deviner à quelle offre quelqu’un avait répondu."
            },
            {
              "type": "p",
              "text": "La liste s’est vite allongée : 2 028 leads issus de sept campagnes, dont 202 arrivés rien que la dernière semaine. Pour une équipe qui gère aussi les espaces, les événements et la communauté, avoir tous les leads au même endroit, prêts à être relancés, a fait la différence entre une boîte de réception débordée et un vrai pipeline."
            },
            {
              "type": "stats",
              "variant": "results",
              "items": [
                {
                  "value": "2 028",
                  "label": "leads dans le module Leads de Checkgrow, chacun lié à sa campagne"
                },
                {
                  "value": "7",
                  "label": "campagnes génératrices de leads, sur Meta et Google Ads"
                },
                {
                  "value": "202",
                  "label": "nouveaux leads la dernière semaine"
                }
              ]
            }
          ]
        },
        {
          "label": "Tâches",
          "title": "Une liste de tâches IA pour ce qui compte cette semaine",
          "blocks": [
            {
              "type": "p",
              "text": "Avec les concurrents, le site, les contenus et les campagnes réunis dans un seul espace de travail, la question suivante est toujours la même : par quoi commencer ? Le module Tâches y répond. L’IA de Checkgrow lit tout ce qui est connecté à l’espace de travail et recommande les tâches qui comptent pour WESPA à ce moment-là, chacune avec une priorité, une catégorie et une estimation du temps nécessaire."
            },
            {
              "type": "figure",
              "variant": "wide",
              "image": {
                "src": "/success-stories/wespa-2028-leads-in-a-month/wespa-ai-recommended-marketing-tasks.webp",
                "alt": "Les tâches recommandées de Checkgrow pour WESPA : huit tâches de marketing, d’analytics, de design et de vente générées par IA, avec priorité, catégorie et estimation de durée, dont le lancement d’une campagne vidéo sur le coworking à Zagreb, la validation du suivi des conversions, la création d’une campagne carrousel sur quatre offres et la création d’une landing page comparative pour le coworking",
                "width": 2000,
                "height": 1265
              },
              "caption": "Tâches recommandées par l’IA pour WESPA dans le module Tâches de Checkgrow, actualisées chaque semaine."
            },
            {
              "type": "p",
              "text": "Les recommandations étaient propres à WESPA, pas des conseils marketing génériques : lancer une campagne vidéo sur le coworking à Zagreb à 20 € par jour, valider le suivi des conversions, construire une campagne carrousel présentant quatre offres de WESPA, créer une landing page comparant les formules de coworking, développer un cluster SEO autour des recherches de coworking à Zagreb et mettre en place une séquence de relance pour les demandes. Un clic sur « Générer la tâche » transforme n’importe laquelle en tâche au périmètre déjà défini, et la liste se met à jour chaque semaine."
            }
          ]
        },
        {
          "label": "Suivi et KPI",
          "title": "Un tunnel qui montre où les gens convertissent",
          "blocks": [
            {
              "type": "p",
              "text": "Avec Google Analytics, Meta et Google Ads côte à côte dans Insights, WESPA peut lire tout son tunnel, tous canaux confondus, de la première visite au moment où quelqu’un prend contact. En haut, 71 039 événements : pages vues, sessions et premières visites. Au milieu, 2 119 actions d’engagement, avec en tête 1 032 interactions WhatsApp, 749 téléchargements de fichiers et 338 formulaires commencés. En bas, 567 conversions : confirmations et formulaires envoyés."
            },
            {
              "type": "figure",
              "variant": "wide",
              "image": {
                "src": "/success-stories/wespa-2028-leads-in-a-month/wespa-insights-funnel-reporting-conversion-rate.webp",
                "alt": "Le reporting de tunnel de Checkgrow Insights pour WESPA, tous canaux confondus : 71 039 événements en haut du tunnel, 2 119 au milieu, avec en tête 1 032 interactions WhatsApp, et 567 conversions en bas, avec un taux de 26,8 % des visiteurs engagés vers les conversions et la recherche payante Google en première source",
                "width": 2000,
                "height": 612
              },
              "caption": "Le tunnel de WESPA, tous canaux confondus, dans Checkgrow Insights, avec les taux de conversion entre les étapes."
            },
            {
              "type": "p",
              "text": "Le chiffre marquant était celui de la dernière étape : 26,8 % des personnes engagées ont fini par convertir en bas du tunnel, un taux élevé pour une activité où chaque conversion est une vraie demande. La recherche payante Google a apporté le plus de conversions, suivie de la recherche organique Google et des visites directes."
            },
            {
              "type": "p",
              "text": "Insights a aussi montré ce qui poussait les gens à prendre contact. Pas le message de marque soigné, mais la communauté. Deux versions de la création community5 .1 ont obtenu le plus de résultats sur Meta, 239 et 133, toutes deux avec des taux de clics supérieurs à 3 %, et une création pour un seul événement culinaire a apporté à elle seule 128 résultats."
            },
            {
              "type": "stats",
              "variant": "findings",
              "items": [
                {
                  "value": "26,8 %",
                  "label": "des visiteurs engagés ont converti en bas du tunnel, tous canaux confondus"
                },
                {
                  "value": "1 032",
                  "label": "interactions WhatsApp au milieu du tunnel"
                },
                {
                  "value": "239",
                  "label": "résultats pour la meilleure création communautaire, avec un taux de clics de 3,56 %"
                }
              ]
            }
          ]
        },
        {
          "label": "Les résultats",
          "title": "Six fois plus de conversations WhatsApp",
          "blocks": [
            {
              "type": "p",
              "text": "Pour WESPA, la conversation qui compte le plus se passe sur WhatsApp, là où une question sur un poste de travail devient une visite. En un mois, ces conversations sont passées de 99 à 590, soit une hausse de 496 %, engagées par 275 personnes différentes. Smart Reporting l’a fait ressortir automatiquement : WhatsApp était la première action sur le site de WESPA."
            },
            {
              "type": "stats",
              "variant": "results",
              "items": [
                {
                  "value": "590",
                  "label": "conversations WhatsApp, en hausse de 496 %, venant de 275 personnes"
                },
                {
                  "value": "+136 %",
                  "label": "de nouveaux visiteurs : 4 963 premières visites contre 2 103 auparavant"
                },
                {
                  "value": "+85,6 %",
                  "label": "de pages vues, à 10 975"
                }
              ]
            },
            {
              "type": "p",
              "text": "Le reste du tunnel a suivi. Les nouveaux visiteurs ont progressé de 136 %, à 4 963, et les pages vues de 85,6 %, à 10 975, et le lundi est devenu le jour le plus actif de la semaine sur le site."
            },
            {
              "type": "figure",
              "variant": "wide",
              "image": {
                "src": "/success-stories/wespa-2028-leads-in-a-month/wespa-smart-reporting-new-visitors-whatsapp-leads.webp",
                "alt": "Smart Reporting de Checkgrow pour WESPA : la recherche payante Google en première source de trafic, nouveaux visiteurs en hausse de 136 % avec 4 963 premières visites contre 2 103, le lundi comme jour le plus actif, et WhatsApp en première action avec 590 clics de 275 utilisateurs",
                "width": 852,
                "height": 273
              },
              "caption": "Nouveaux visiteurs en hausse de 136 % et WhatsApp en première action, dans Smart Reporting de Checkgrow."
            }
          ]
        }
      ],
      "statement": {
        "text": "WESPA avait déjà les espaces et la communauté. Checkgrow lui a donné un seul endroit pour comprendre son marché, corriger son site, publier sur les sujets dont le marché parlait, mener une campagne pour chaque offre et savoir quoi faire ensuite, et c’est ce qui a transformé l’attention en 2 028 leads et en six fois plus de conversations WhatsApp.",
        "cite": "Checkgrow"
      },
      "faq": [
        {
          "q": "Comment un espace de coworking peut-il générer plus de leads avec Checkgrow ?",
          "a": "En pilotant son marketing depuis un seul espace de travail Checkgrow : décrivez les espaces et les offres dans le Centre de connaissances, analysez les concurrents locaux, lancez une campagne par offre et rassemblez chaque demande dans Leads. WESPA, opérateur de coworking à Zagreb, a ainsi capté 2 028 leads et fait progresser ses conversations WhatsApp de 496 % en un mois."
        },
        {
          "q": "Pourquoi mener une campagne distincte pour chaque offre ?",
          "a": "Parce que les personnes qui cherchent une salle de réunion, un bureau privatif ou un poste en coworking ne réagissent pas aux mêmes messages. Dans Campagnes, chaque offre peut avoir sa propre campagne, construite à partir du même cerveau de l’entreprise pour que la marque reste cohérente. WESPA a ainsi mené cinq campagnes Meta, pour la communauté, les événements, les bureaux et salles de réunion, le coworking et le recrutement, en plus de Google Ads."
        },
        {
          "q": "Comment le module Leads de Checkgrow garde-t-il la trace de l’origine des leads ?",
          "a": "Chaque demande issue d’une campagne connectée arrive dans une seule liste du module Leads de Checkgrow, étiquetée avec la campagne qui l’a amenée. Plus besoin d’exporter à la main les contacts des plateformes publicitaires et de les rapprocher des publicités : on voit à quelle offre chaque lead a répondu, et la relance peut partir de la bonne conversation."
        },
        {
          "q": "Comment Checkgrow audite-t-il un site web pour la conversion, le SEO et la visibilité dans l’IA ?",
          "a": "Le module Site web de Checkgrow réalise un audit de conversion sur plusieurs pages, sur ordinateur et sur mobile, note chaque domaine, comme la stratégie de conversion, le message et l’UX, et transforme les constats en une liste de corrections hiérarchisée, entre points bloquants et gains rapides. Le SEO, le suivi et la visibilité dans l’IA, c’est-à-dire la façon dont le site apparaît dans les moteurs de réponse IA, se trouvent au même endroit. L’audit de WESPA a relevé 5 problèmes qui bloquent les inscriptions et 7 gains rapides."
        },
        {
          "q": "Comment une entreprise peut-elle créer avec l’IA des contenus sur les tendances de son marché ?",
          "a": "Le module Contenus de Checkgrow analyse chaque semaine l’actualité et les tendances liées à vos mots-clés, et classe chaque article selon sa pertinence pour votre activité. Un clic sur « Réécrire » transforme une tendance en publication ou en article dans votre propre voix, ancré dans le cerveau de votre entreprise. C’est ainsi que WESPA suit les tendances du coworking et des espaces événementiels en Europe."
        },
        {
          "q": "Que sont les tâches recommandées par l’IA dans Checkgrow ?",
          "a": "Le module Tâches de Checkgrow lit vos données connectées, vos campagnes, l’audit de votre site et vos concurrents, et recommande les tâches les plus importantes du moment, chacune avec une priorité, une catégorie et une estimation du temps nécessaire. Un clic génère la tâche complète. Pour WESPA, les recommandations comprenaient la validation du suivi des conversions, une campagne vidéo sur le coworking à Zagreb et une landing page comparative."
        },
        {
          "q": "Comment comparer mon compte Instagram à ceux de mes concurrents ?",
          "a": "Le module Réseaux sociaux de Checkgrow classe votre compte Instagram parmi les comptes concurrents que vous suivez, avec votre position, l’écart d’abonnés et l’écart à la médiane des concurrents, au-dessus ou en dessous. WESPA a ainsi constaté qu’il se classait 2e sur 8 comptes locaux de coworking, 172,9 % au-dessus de la médiane, ce qui a orienté une stratégie fondée sur sa communauté existante."
        },
        {
          "q": "Que montre Checkgrow sur la publicité des concurrents ?",
          "a": "Le module Concurrents de Checkgrow s’appuie sur une recherche par IA pour suivre les entreprises que vous choisissez et collecter leurs publicités actives sur Meta et LinkedIn, ainsi que leurs audiences sur les réseaux sociaux, leurs thèmes et leur actualité. WESPA suit ainsi neuf concurrents du coworking, de Regus et ses 143 publicités actives aux opérateurs locaux qui n’en diffusent presque aucune, sans consulter chaque bibliothèque publicitaire à la main."
        },
        {
          "q": "Comment savoir quelles publicités déclenchent des conversations WhatsApp ?",
          "a": "Checkgrow Insights réunit Google Analytics, Meta et Google Ads dans une seule vue et suit les actions qui comptent pour votre activité, comme les clics WhatsApp, les formulaires ou les réservations, à côté des campagnes et des créations qui les ont générées. Pour WESPA, il a montré que les créations centrées sur la communauté et les annonces Google pour les salles de réunion et les pass d’essai gratuits lançaient le plus de conversations."
        },
        {
          "q": "Checkgrow convient-il aux entreprises de services locales ?",
          "a": "Oui. Les entreprises locales qui vendent plusieurs services, comme les espaces de coworking, les studios, les cliniques ou les lieux événementiels, ont tout intérêt à réunir chaque offre, chaque campagne et chaque lead dans un seul espace de travail. Checkgrow donne à une petite équipe la veille concurrentielle, la planification de campagnes, le suivi des leads et le reporting qui demanderaient sinon plusieurs outils et plusieurs spécialistes."
        }
      ],
      "footnote": "Chiffres issus de l’espace de travail Checkgrow de WESPA, du 2 septembre au 2 octobre 2026."
    }
  ],
};
