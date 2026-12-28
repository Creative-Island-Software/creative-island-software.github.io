import type { Dictionary } from "./types"

export const de: Dictionary = {
  meta: {
    title: "Creative Island Software · Einfache Apps ohne Konto",
    description:
      "Creative Island Software: einfache, schöne Mobile-Apps ohne Konto. Kaizen, Toki, Danjiki und Kakeibo, entwickelt von Bastián Berríos in Chile.",
  },
  nav: { label: "Hauptmenü", about: "Über mich", projects: "Apps", contact: "Kontakt", collabs: "Projekte" },
  hero: {
    eyebrow: "Unabhängige Entwicklung · Chile",
    titleLine1: "Einfache Apps,",
    titleLine2: "schön und ohne Konto.",
    ctaProjects: "Meine Apps ansehen",
    ctaContact: "Kontakt",
    iconsLabel: "Meine Apps",
  },
  about: {
    title: "Über mich",
    paragraphs: [
      "Ich bin Bastián Berríos, Informatik-Ingenieur (Ingeniero Civil Informático) aus Chile mit über 5 Jahren Erfahrung in der Software- und Spieleentwicklung. Creative Island Software ist mein unabhängiges Studio: eine kleine Insel, auf der ich einfache, schöne Apps entwickle, die deine Privatsphäre respektieren.",
      "Ich war am gesamten Produktzyklus beteiligt: Anforderungen, Design, Programmierung, Tests und Wartung. Meine Apps nutzen React, TypeScript und Tauri, verlangen kein Konto und speichern deine Daten nur auf deinem Gerät.",
      "Der Name Creative Island Software entstand in meinem ersten Studienjahr, als ich für ein Fach eine fiktive Firma gründete. Ich war schon immer überzeugt, dass ein Projekt einen Vor- und Nachnamen braucht, um Wirklichkeit zu werden. Mein Ziel ist es, daraus bald ein echtes Unternehmen zu machen.",
    ],
    values: [
      { title: "Ohne Konto", text: "App öffnen und loslegen. Keine Registrierung, keine Passwörter." },
      { title: "Daten auf deinem Gerät", text: "Alles wird lokal gespeichert; es gibt keine eigenen Server." },
      { title: "Mit Liebe gemacht", text: "Sorgfältige, klare Oberflächen ohne Ablenkung." },
    ],
  },
  projects: {
    title: "Apps",
    intro: "Apps mit React, TypeScript und Tauri, mit nativer Schicht auf Android.",
    published: "Veröffentlicht",
    development: "In Entwicklung",
    play: "Bei Google Play ansehen",
    allOnPlay: "Alle meine Apps bei Google Play ansehen",
    zoom: "Vergrößern: {alt}",
    close: "Schließen",
    chipsLabel: "Plattformen und Technologie",
    shotAlt: "{app}: Screenshot {n}",
  },
  collabs: {
    title: "Projekte",
    intro: "Videospiele, interaktive Erlebnisse und Programme, an denen ich als Programmierer gearbeitet habe.",
    visit: "Projekt ansehen",
    credit: "Offizielles Spielbild, © der jeweiligen Rechteinhaber.",
    creditCapture: "Bild aus einem Video des Projekts.",
    independent: "Unabhängiges Projekt",
    items: {
      "empresa-agricola": {
        role: "Urheber und Entwickler",
        description:
          "Desktop-Programm zur Verwaltung der Personaldaten der Beschäftigten eines Agrarbetriebs. Statt über Tausende Word-Verträge verstreuter Daten gibt es einen Datensatz pro Person, mit Suche nach Name oder RUT (chilenische Ausweisnummer), CSV-Import und -Export und automatischen Sicherungen. Funktioniert ohne Internet.",
        credit: "Die Oberfläche ist auf Spanisch. Die Personen im Screenshot sind frei erfunden.",
      },
      "under-roots": {
        role: "Entwickler (Godot)",
        description:
          "Ein 3D-Collectathon-Plattformer mit Action- und Schleichelementen, im Retro-Stil mit modernen Bewegungen. Ich habe die Plattform-Logik und Physik, ein Checkpoint-System mit Zustandsverwaltung sowie Interaktions- und Spielersteuerungsmechaniken entwickelt.",
      },
      "tormented-souls": {
        role: "Spieleprogrammierer",
        description:
          "Ein Survival-Horror-Abenteuer mit fester Kamera, inspiriert von den Klassikern des Genres und auf Steam erhältlich. Ich war an der Programmierung beteiligt.",
      },
      "revenant-souls": {
        role: "Lead-Programmierer und Spieldesign",
        description:
          "Ein Survival- und Erkundungsspiel in einer offenen 2D-Welt mit permanentem Tod und Wiederbelebung durch Opfer. Ich habe die Entwicklung geleitet: Design-Dokument (GDD) verfasst, Teammeetings geleitet, die Planung unterstützt und neue Mechaniken entworfen.",
      },
      "museo-corbeta-esmeralda": {
        role: "Teamleiter und Programmierer (Unity)",
        description:
          "Ein interaktives Erlebnis für das Museum Corbeta Esmeralda mit Animationen, Karten und Aktivitäten rund um das Meer und die Häfen Chiles. Ich habe ein kleines Team geleitet und mich mit dem Kunden getroffen, um den Umfang festzulegen.",
      },
      "toro-de-piedra": {
        role: "Teamleiter und Programmierer (Unity)",
        description:
          "Eine interaktive Kinect-Aktivität für den Wein Toro de Piedra: Das Publikum machte mit, indem es vor einem Bildschirm Trauben stampfte. Ich habe ein kleines Team geleitet und mich mit dem Kunden getroffen, um den Umfang festzulegen.",
      },
      "dr-panda-school": {
        role: "Programmierer (Portierung)",
        description:
          "Ein Kinderspiel von Dr. Panda in der Webversion. Ich habe an der Portierung des Spiels von Unity (C#) nach Cocos Creator (TypeScript) mitgewirkt.",
      },
    },
  },
  contact: {
    title: "Kontakt",
    introGithub: "Mehr von meiner Arbeit findest du auf GitHub.",
    introEmail: "Fragen, Ideen oder Feedback zu einer App? Schreib mir.",
    github: "GitHub · bbastiann",
  },
  footer: { country: "Chile", privacy: "Datenschutzerklärung" },
  apps: {
    motivzen: {
      tagline: "Ein stoisches Zitat für jeden Tag",
      description:
        "Jeden Tag ein kurzer, kraftvoller Satz im Geist der Stoa, in der App und in einem Widget auf dem Startbildschirm. Zitate von Mark Aurel, Seneca, Epiktet und anderen, eigene Maximen, optionale tägliche Erinnerung und 8 Sprachen.",
    },
    aguita: {
      tagline: "Deine Erinnerung ans Wassertrinken",
      description:
        "Erfasse jedes Glas mit einem Tipp und sieh deinen Fortschritt zum Tagesziel, mit Verlauf, Serien und täglich einem Fakt zum Trinken. Mit sanften Erinnerungen in deinem Zeitfenster und einem Widget für den Startbildschirm.",
    },
    kaizen: {
      tagline: "Werde jeden Tag ein bisschen besser",
      description:
        "Ein minimalistischer, gemütlicher Gewohnheitstracker. Hake deine Tagesliste ab, baue Serien auf und verfolge deinen Fortschritt nach Woche, Monat und Jahr. Mit Gewohnheiten zum Abgewöhnen, farbigen Kategorien und Widgets auf dem Startbildschirm.",
    },
    toki: {
      tagline: "Ruhiges Pomodoro zum Lernen",
      description:
        "Ein Fokus-Timer mit gemütlicher Atmosphäre. Pomodoro, Countdown und Stoppuhr, mit digitaler, ringförmiger oder analoger Uhr, hellem und dunklem Design und Statistiken zu deinen Fokus-Sitzungen.",
    },
    danjiki: {
      tagline: "Dein Protokoll fürs Intervallfasten",
      description:
        "Protokolliere dein Fasten mit einem Timer und Plänen wie 16-8 oder 18-6. Entdecke die 11 Phasen des Körpers während des Fastens, trage dein Gewicht ein und verfolge deinen Verlauf. Mit Widget und Hinweisen bei jeder neuen Phase. In 8 Sprachen verfügbar.",
    },
    "bolsillo-claro": {
      tagline: "Ausgaben und Karten im Blick",
      description:
        "Behalte Kartenlimits und kleine Ausgaben im Blick: verfügbarer Rahmen, Abschluss- und Zahlungstermine, Monatsziel, wiederkehrende Ausgaben, Ratenkäufe und Sicherung als Datei. In 8 Sprachen verfügbar.",
    },
  },
}
