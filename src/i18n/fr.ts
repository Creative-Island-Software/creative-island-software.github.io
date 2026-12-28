import type { Dictionary } from "./types"

export const fr: Dictionary = {
  meta: {
    title: "Creative Island Software · Des apps simples, sans compte",
    description:
      "Creative Island Software : des applications mobiles simples et belles, sans compte. Kaizen, Toki, Danjiki et Kakeibo, développées par Bastián Berríos au Chili.",
  },
  nav: { label: "Principal", about: "À propos", projects: "Apps", contact: "Contact", collabs: "Projets" },
  hero: {
    eyebrow: "Développement indépendant · Chili",
    titleLine1: "Des apps simples,",
    titleLine2: "belles et sans compte.",
    ctaProjects: "Voir mes apps",
    ctaContact: "Contact",
    iconsLabel: "Mes apps",
  },
  about: {
    title: "À propos",
    paragraphs: [
      "Je suis Bastián Berríos, ingénieur en informatique (Ingeniero Civil Informático) chilien, avec plus de 5 ans d'expérience en développement de logiciels et de jeux vidéo. Creative Island Software est mon studio indépendant : une petite île où je crée des apps simples, belles et respectueuses de votre vie privée.",
      "J'ai participé à tout le cycle d'un produit : recueil des besoins, conception, programmation, tests et maintenance. Mes apps utilisent React, TypeScript et Tauri, ne demandent pas de compte et gardent vos données uniquement sur votre appareil.",
      "Le nom Creative Island Software est né pendant ma première année d'université, en créant une entreprise fictive pour un cours. J'ai toujours pensé qu'un projet, pour devenir réalité, a besoin d'un nom et d'un prénom. Mon objectif est d'en faire bientôt une vraie entreprise.",
    ],
    values: [
      { title: "Sans compte", text: "Vous ouvrez l'app et vous l'utilisez. Aucune inscription, aucun mot de passe." },
      { title: "Données sur votre appareil", text: "Tout est enregistré localement ; il n'y a pas de serveurs propres." },
      { title: "Faites avec soin", text: "Des interfaces soignées, claires et sans distraction." },
    ],
  },
  projects: {
    title: "Apps",
    intro: "Des apps créées avec React, TypeScript et Tauri, avec une couche native sur Android.",
    published: "Publiée",
    development: "En développement",
    play: "Voir sur Google Play",
    allOnPlay: "Voir toutes mes apps sur Google Play",
    zoom: "Agrandir : {alt}",
    close: "Fermer",
    chipsLabel: "Plateformes et technologies",
    shotAlt: "{app} : capture d'écran {n}",
  },
  collabs: {
    title: "Projets",
    intro: "Jeux vidéo, expériences interactives et logiciels sur lesquels j'ai travaillé comme programmeur.",
    visit: "Voir le projet",
    credit: "Image officielle du jeu, © de ses ayants droit.",
    creditCapture: "Image tirée d'une vidéo du projet.",
    independent: "Projet indépendant",
    items: {
      "empresa-agricola": {
        role: "Créateur et développeur",
        description:
          "Logiciel de bureau pour gérer les fiches des travailleurs d’une entreprise agricole. Il remplace des données dispersées dans des milliers de contrats Word par une fiche unique par personne, avec recherche par nom ou RUT (le numéro d’identité chilien), import et export CSV et sauvegardes automatiques. Il fonctionne sans internet.",
        credit: "L’interface est en espagnol. Les personnes visibles sur la capture sont fictives.",
      },
      "under-roots": {
        role: "Développeur (Godot)",
        description:
          "Un jeu de plateformes 3D de collecte avec des éléments d'action et d'infiltration, à l'esprit rétro et aux déplacements modernes. J'ai développé la logique de plateformes et la physique, un système de points de contrôle avec gestion d'états et les mécaniques d'interaction et de contrôle du joueur.",
      },
      "tormented-souls": {
        role: "Programmeur de jeux vidéo",
        description:
          "Une aventure de survival horror à caméra fixe, inspirée des classiques du genre et disponible sur Steam. J'ai participé à sa programmation.",
      },
      "revenant-souls": {
        role: "Programmeur principal et game design",
        description:
          "Un jeu de survie et d'exploration dans un monde ouvert 2D, avec mort permanente et résurrection au prix de sacrifices. J'ai dirigé son développement : rédaction du document de conception (GDD), animation des réunions d'équipe, appui à la planification et conception de nouvelles mécaniques.",
      },
      "museo-corbeta-esmeralda": {
        role: "Chef d'équipe et programmeur (Unity)",
        description:
          "Une expérience interactive pour le musée Corbeta Esmeralda, avec des animations, des cartes et des activités sur la mer et les ports du Chili. J'ai dirigé une petite équipe et rencontré le client pour définir le périmètre.",
      },
      "toro-de-piedra": {
        role: "Chef d'équipe et programmeur (Unity)",
        description:
          "Une activité interactive avec Kinect pour le vin Toro de Piedra : le public participait en foulant du raisin devant un écran. J'ai dirigé une petite équipe et rencontré le client pour définir le périmètre.",
      },
      "dr-panda-school": {
        role: "Programmeur (portage)",
        description:
          "Un jeu pour enfants de Dr. Panda dans sa version web. J'ai participé au portage du jeu de Unity (C#) vers Cocos Creator (TypeScript).",
      },
    },
  },
  contact: {
    title: "Contact",
    introGithub: "Découvrez plus de mon travail sur GitHub.",
    introEmail: "Des questions, des idées ou des remarques sur une app ? Écrivez-moi.",
    github: "GitHub · bbastiann",
  },
  footer: { country: "Chili", privacy: "Politique de confidentialité" },
  apps: {
    motivzen: {
      tagline: "Une citation stoïcienne pour chaque jour",
      description:
        "Chaque jour, une phrase courte et forte inspirée du stoïcisme, dans l'application et dans un widget sur l'écran d'accueil. Citations de Marc Aurèle, Sénèque, Épictète et d'autres, maximes originales, rappel quotidien facultatif et 8 langues.",
    },
    aguita: {
      tagline: "Votre rappel pour boire de l'eau",
      description:
        "Notez chaque verre d'un geste et suivez votre progression vers l'objectif du jour, avec historique, séries et une info sur l'hydratation chaque jour. Avec des rappels doux selon votre horaire et un widget pour l'écran d'accueil.",
    },
    kaizen: {
      tagline: "Progressez un peu chaque jour",
      description:
        "Un suivi d'habitudes minimaliste et chaleureux. Cochez votre liste quotidienne, construisez des séries et suivez vos progrès par semaine, mois et année. Inclut des habitudes à arrêter, des catégories colorées et des widgets sur l'écran d'accueil.",
    },
    toki: {
      tagline: "Un Pomodoro serein pour étudier",
      description:
        "Un minuteur de concentration à l'ambiance cosy. Pomodoro, compte à rebours et chronomètre, avec horloge numérique, en anneau ou analogique, thèmes clair et sombre et statistiques de vos sessions de concentration.",
    },
    danjiki: {
      tagline: "Votre suivi de jeûne intermittent",
      description:
        "Suivez votre jeûne avec un chronomètre et des plans comme 16-8 ou 18-6. Découvrez les 11 étapes du corps pendant que vous jeûnez, notez votre poids et suivez votre évolution. Avec widget et alertes à chaque nouvelle étape. Disponible en 8 langues.",
    },
    "bolsillo-claro": {
      tagline: "Dépenses et cartes, en clair",
      description:
        "Suivez les plafonds de vos cartes et vos petites dépenses : ce qu'il vous reste, les dates de clôture et de paiement, un objectif mensuel, les dépenses récurrentes, les paiements échelonnés et une sauvegarde en fichier. Disponible en 8 langues.",
    },
  },
}
