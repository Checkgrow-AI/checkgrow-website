import type { Localized } from "../../types";
import type { markdown as source } from "../en/markdown";

export const markdown: Localized<typeof source> = {
  source: "Source : {url}",
  contact: {
    title: "Nous contacter",
    startFree: "Commencer gratuitement (essai gratuit de 30 jours, sans carte bancaire) : {url}",
    contactSales: "Contacter les ventes : {url}",
    email: "E-mail : {email}",
    trustpilot: "Avis Trustpilot : {url}",
  },
  pages: {
    home: {
      title: "Checkgrow : le growth marketing nativement IA",
      description:
        "Le moteur go-to-market qui apprend de votre produit, de vos acheteurs, de votre marché et de vos canaux : un seul cerveau de l’entreprise pour la stratégie, les contenus, les campagnes, l’intelligence commerciale et le reporting.",
    },
    sales: {
      title: "Checkgrow Sales",
      description:
        "Le Sales Brain IA des équipes go-to-market : des listes classées selon votre ICP, une prospection LinkedIn validée avec la voix de chaque commercial, des réponses triées pour vous et un historique commercial unique que la direction peut suivre.",
    },
    faq: {
      title: "FAQ Checkgrow",
      description:
        "Tout savoir sur Checkgrow : la plateforme, comment elle apprend votre entreprise, intégrations et modèles d’IA, prospection LinkedIn, tarifs et offres, sécurité des données et RGPD.",
    },
    pricing: { title: "Tarifs Checkgrow" },
    features: {
      title: "Fonctionnalités Checkgrow",
      description:
        "Chaque fonctionnalité de la plateforme en trois étapes : Centre de connaissances, Insights, Campagnes, Creative Studio, Contenus, Réseaux sociaux, Concurrents, Ventes et Assistant IA.",
    },
    useCases: {
      title: "Cas d’usage Checkgrow",
      description: "Comment les équipes marketing pilotent leurs opérations marketing, rédigent avec une IA qui connaît leur marque et rendent compte au conseil d’administration avec Checkgrow.",
    },
    stories: {
      title: "Checkgrow : témoignages clients en growth marketing",
      description: "Comment de vraies équipes grandissent avec Checkgrow : plus de réservations, plus de leads et un coût par achat réduit, chaque chiffre daté et confirmé par le client.",
    },
    news: {
      title: "Actualités Checkgrow",
      description: "Tutoriels pratiques et bilans de sécurité de Checkgrow.",
    },
  },
  pricing: {
    intro:
      "Quatre offres, d’une seule marque à une équipe growth et une plateforme conçue autour de votre organisation. Prix hors TVA ; la facturation annuelle vous fait économiser 10 %. Les Growth Credits se rechargent à tout moment, quelle que soit votre offre.",
    plansTitle: "Offres",
    customPricing: "sur devis",
    perMonth: "{amount} par mois",
    billedAnnually: "Facturation annuelle : {monthly} par mois ({yearly} par an).",
    service: "Accompagnement : {title}.",
    roles: "Rôles : {roles}.",
    getStarted: "Pour commencer : {cta} ({url}). {note}.",
    replacesTitle: "Ce que Checkgrow remplace",
    replacesIntro:
      "Une stack growth classique cumule onze abonnements, soit environ {total} par mois, hors utilisateurs supplémentaires et dépassements. Les outils tiers sont des exemples par catégorie, aux tarifs publics habituels.",
    table: {
      categoryHeading: "Catégorie",
      tools: "Outils classiques",
      price: "Prix habituel",
      inCheckgrow: "Dans Checkgrow",
      perMonth: "{amount}/mois",
    },
    questionsTitle: "Questions sur les tarifs",
  },
  home: {
    intro:
      "Le moteur go-to-market qui apprend de votre produit, de vos acheteurs, de votre marché et de vos canaux. La croissance ne devrait pas dépendre de qui est autour de la table. Checkgrow réunit tout ce que votre entreprise sait dans un seul et unique système d’exploitation, qui apprend, s’améliore et travaille pour chaque équipe. Il transforme vos connaissances en clients et en notoriété.",
    positioning:
      "Positionnement : le growth marketing nativement IA. Conçu pour les CMO, les équipes marketing grands comptes, les opérations marketing et commerciales, les équipes growth et data, et les fondateurs. Compatible avec OpenAI, Google Gemini, Anthropic Claude et Perplexity, sans dépendance à un modèle. Noté 4,4 (Excellent) sur Trustpilot, sur la base de 12 avis.",
    problemTitle: "Le problème : chaque outil marketing repart de zéro",
    problemBody:
      "Cinq outils, c’est expliquer votre activité cinq fois, puis encore à chaque nouvelle campagne, chaque recrutement, chaque prompt IA. Rien ne se transmet. Rien ne retient ce qui a vraiment marché. Vous ne devriez pas avoir besoin d’un data analyst pour lire votre propre tunnel de conversion.",
    shiftTitle: "Ce qui change avec Checkgrow",
    whyTitle: "Pourquoi Checkgrow : pas un outil d’IA de plus",
    featuresTitle: "Les fonctionnalités en pratique",
    everyFeature: "Chaque fonctionnalité, étape par étape : {link}",
    featuresLink: "Fonctionnalités",
    customersTitle: "Ce qu’en disent nos clients",
    caseStudies: "Études de cas clients : {link}",
    successStoriesLink: "Témoignages clients",
    useCasesTitle: "Cas d’usage",
    integrationsTitle: "Intégrations",
    whoTitle: "Pour qui",
    who: [
      "Fondateurs et CMO : fixez le cap une fois. Définissez la marque, l’offre et l’acheteur cible une seule fois ; tout ce qui est produit ensuite reste fidèle au message.",
      "Marketing ops et sales ops : passez à la vitesse supérieure. Des agents spécialisés produisent contenus, publicités, messages de prospection et créations qui connaissent déjà votre produit, votre audience et votre ton.",
      "Growth et analytics : bouclez la boucle. Voyez ce qui a converti et pourquoi, avec des correctifs classés par priorité et envoyés dans la campagne suivante sous forme de tâches suivies.",
      "Grandes entreprises : des systèmes d’IA sur mesure pour accélérer la croissance, y compris des déploiements auto-hébergés et développés sur mesure, adaptés à votre stack, à vos exigences de sécurité et à votre souveraineté des données.",
    ],
    pricingTitle: "Tarifs",
    custom: "sur devis",
    perMonth: "{amount}/mois",
    fullPlans: "Le détail des offres : {link}",
    pricingLink: "Tarifs",
    faqTitle: "FAQ",
    everyQuestion: "Toutes les questions, par thème : {link}",
    faqLink: "FAQ",
  },
  sales: {
    startFree: "Commencer gratuitement (essai gratuit de 30 jours) : {url}. Contacter les ventes : {sales}",
    modulesTitle: "Trois modules, un seul Sales Brain",
    whyTitle: "Pourquoi Checkgrow Sales",
    whyBody:
      "La plupart des outils envoient des messages. Checkgrow construit votre cerveau commercial : chaque conversation devient une connaissance de l’entreprise, un jeu de données propriétaire sur ce à quoi vos acheteurs réagissent, qui vous appartient et s’enrichit avec chaque commercial.",
    enterpriseTitle: "Conçu pour le go-to-market des grandes entreprises",
    faqTitle: "FAQ",
  },
  faq: {
    intro: "Tout ce que les équipes demandent sur Checkgrow : la plateforme, le cerveau de l’entreprise, les intégrations et modèles d’IA, la prospection commerciale, les tarifs et la sécurité.",
  },
  features: {
    intro: "Chaque fonctionnalité de Checkgrow en trois étapes. Toutes s’appuient sur un seul Centre de connaissances : chacune connaît donc déjà votre marque, vos produits et vos acheteurs.",
  },
  useCases: {
    intro:
      "Les missions que les équipes marketing confient à Checkgrow, de bout en bout : le problème, quatre étapes dans la plateforme, le résultat et une FAQ honnête qui dit aussi ce que Checkgrow ne fait pas.",
  },
  useCase: {
    meta: "Cas d’usage : {feature}. Mis à jour le {date}.",
    inShortTitle: "En bref",
    builtFor: "Conçu pour : {audiences}. {worksWithLabel} : {tools}.",
    problemTitle: "Le problème : {title}",
    howTitle: "Comment ça marche dans Checkgrow",
    outcomeTitle: "Le résultat",
    proofTitle: "La preuve par nos clients",
    faqTitle: "FAQ",
    relatedTitle: "Cas d’usage associés",
  },
  stories: {
    intro: "De vraies équipes, de vrais chiffres : comment des entreprises planifient, lancent et mesurent leur croissance avec Checkgrow. Chaque chiffre est daté et confirmé par le client.",
    storiesTitle: "Témoignages clients",
    testimonialsTitle: "Ce que disent nos clients",
  },
  news: {
    intro: "Tutoriels pratiques et bilans de sécurité de Checkgrow.",
  },
  story: {
    meta: "Témoignage client · {kicker} · Publié le {date}",
    takeawaysTitle: "À retenir",
    aboutTitle: "À propos de {company}",
    featuresUsed: "Fonctionnalités Checkgrow utilisées : {features}.",
    faqTitle: "FAQ",
  },
  tutorial: {
    meta: "Tutoriel · {category} · Publié le {date}",
    beforeYouStart: "Avant de commencer :",
    videosTitle: "Vidéos",
    stepsTitle: "Étape par étape",
    takeawayTitle: "À retenir",
  },
  security: {
    meta: "Bilan de sécurité · Publié le {date}",
    disclaimer: "Fondé sur une revue interne et sur les preuves de mise en production ; il ne s’agit ni d’une attestation de test d’intrusion indépendant, ni d’une certification de conformité.",
  },
  llms: {
    intro:
      "Checkgrow est une plateforme de growth marketing nativement IA : un moteur go-to-market qui apprend de votre produit, de vos acheteurs, de votre marché et de vos canaux. Un seul cerveau de l’entreprise, structuré pour le marketing et la croissance, alimente la stratégie, les contenus, les campagnes, l’intelligence commerciale et le reporting, et chaque résultat vient l’enrichir. Offres à partir de {from} par mois.",
    facts: [
      "Conçu pour les CMO, les équipes marketing grands comptes, les opérations marketing et commerciales, les équipes growth, les agences et les fondateurs.",
      "Offres : Business 499 €/mois (1 marque, 3 membres d’équipe, 5 000 Growth Credits par mois, module Ventes en option à 149 €/mois), Agency 997 €/mois (marques et entreprises clientes illimitées, 5 membres d’équipe, 10 000 Growth Credits par mois, module Ventes en option à 149 €/mois), Growth 4 997 €/mois (équipe growth dédiée, membres illimités, 50 000 Growth Credits par mois, module Ventes inclus, jusqu’à 3 comptes publicitaires), Enterprise sur devis (marque blanche, auto-hébergé). Prix hors TVA.",
      "S’intègre à GA4, Google Ads, Meta Ads, Instagram, LinkedIn, X, HubSpot, Zoho CRM, GoHighLevel, Notion, n8n et aux webhooks ; compatible avec OpenAI, Google Gemini, Anthropic Claude et Perplexity, sans dépendance à un modèle.",
      "Les clients restent propriétaires de leurs données ; les grandes entreprises peuvent auto-héberger Checkgrow pour garantir leur souveraineté des données.",
      "Chaque lien ci-dessous pointe vers une version markdown : chaque page est disponible à son URL suivie de .md ({homeMd} pour la page d’accueil), ou en demandant la page avec l’en-tête HTTP Accept défini sur text/markdown.",
    ],
    keyPagesTitle: "Pages clés",
    useCasesTitle: "Cas d’usage",
    successStoriesTitle: "Témoignages clients",
    tutorialsTitle: "Tutoriels et sécurité",
    optionalTitle: "Optional",
    fullContent: "Tout le contenu du site dans un seul fichier",
    fullContentNote: "toutes les pages ci-dessus en markdown.",
    startFree: "Commencer gratuitement (essai gratuit de 30 jours)",
    contactSales: "Contacter les ventes",
    sitemap: "Plan du site",
    /* llms.txt lists every language; each has its own llms.txt and markdown pages */
    languagesTitle: "Langues",
    languagesIntro: "L’ensemble du site, y compris ces versions markdown, est aussi disponible en :",
  },
};
