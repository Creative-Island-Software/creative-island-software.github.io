import type { Dictionary } from "./types"

export const it: Dictionary = {
  meta: {
    title: "Creative Island Software · App semplici, senza account",
    description:
      "Creative Island Software: app mobili semplici e belle, senza account. Kaizen, Toki, Danjiki e Kakeibo, sviluppate da Bastián Berríos in Cile.",
  },
  nav: { label: "Principale", about: "Chi sono", projects: "App", contact: "Contatti", collabs: "Progetti" },
  hero: {
    eyebrow: "Sviluppo indipendente · Cile",
    titleLine1: "App semplici,",
    titleLine2: "belle e senza account.",
    ctaProjects: "Vedi le mie app",
    ctaContact: "Contatti",
    iconsLabel: "Le mie app",
  },
  about: {
    title: "Chi sono",
    paragraphs: [
      "Sono Bastián Berríos, ingegnere informatico (Ingeniero Civil Informático) cileno, con oltre 5 anni di esperienza nello sviluppo di software e videogiochi. Creative Island Software è il mio studio indipendente: una piccola isola dove creo app semplici, belle e rispettose della tua privacy.",
      "Ho partecipato all'intero ciclo di un prodotto: requisiti, progettazione, programmazione, test e manutenzione. Le mie app usano React, TypeScript e Tauri, non richiedono un account e conservano i tuoi dati solo sul tuo dispositivo.",
      "Il nome Creative Island Software è nato nel mio primo anno di università, creando un'azienda fittizia per un corso. Ho sempre pensato che un progetto, per diventare realtà, abbia bisogno di nome e cognome. Il mio obiettivo è trasformarlo presto in un'azienda vera.",
    ],
    values: [
      { title: "Senza account", text: "Apri l'app e la usi. Nessuna registrazione, nessuna password." },
      { title: "Dati sul tuo dispositivo", text: "Tutto viene salvato in locale; non ci sono server propri." },
      { title: "Fatte con cura", text: "Interfacce curate, chiare e senza distrazioni." },
    ],
  },
  projects: {
    title: "App",
    intro: "App create con React, TypeScript e Tauri, con livello nativo su Android.",
    published: "Pubblicata",
    development: "In sviluppo",
    play: "Scarica da Google Play",
    allOnPlay: "Vedi tutte le mie app su Google Play",
    zoom: "Ingrandisci: {alt}",
    close: "Chiudi",
    chipsLabel: "Piattaforme e tecnologia",
    shotAlt: "{app}: schermata {n}",
  },
  collabs: {
    title: "Progetti",
    intro: "Videogiochi, esperienze interattive e programmi su cui ho lavorato come programmatore.",
    visit: "Vedi il progetto",
    credit: "Immagine ufficiale del gioco, © dei rispettivi titolari.",
    creditCapture: "Immagine tratta da un video del progetto.",
    independent: "Progetto indipendente",
    items: {
      "empresa-agricola": {
        role: "Creatore e sviluppatore",
        description:
          "Programma desktop per gestire le schede dei lavoratori di un’azienda agricola. Sostituisce dati sparsi in migliaia di contratti Word con un’unica scheda per persona, con ricerca per nome o RUT (il codice identificativo cileno), importazione ed esportazione CSV e backup automatici. Funziona senza internet.",
        credit: "L’interfaccia è in spagnolo. Le persone nella schermata sono inventate.",
      },
      "under-roots": {
        role: "Sviluppatore (Godot)",
        description:
          "Un platform 3D a raccolta con elementi di azione e stealth, dall'anima retrò e dai movimenti moderni. Ho sviluppato la logica delle piattaforme e la fisica, un sistema di checkpoint con gestione degli stati e le meccaniche di interazione e controllo del giocatore.",
      },
      "tormented-souls": {
        role: "Programmatore di videogiochi",
        description:
          "Un'avventura survival horror a telecamera fissa, ispirata ai classici del genere e disponibile su Steam. Ho partecipato alla programmazione.",
      },
      "revenant-souls": {
        role: "Lead programmer e game design",
        description:
          "Un gioco di sopravvivenza ed esplorazione in un mondo aperto 2D, con morte permanente e resurrezione in cambio di sacrifici. Ho guidato lo sviluppo: ho scritto il documento di design (GDD), gestito le riunioni del team, supportato la pianificazione e progettato nuove meccaniche.",
      },
      "museo-corbeta-esmeralda": {
        role: "Team lead e programmatore (Unity)",
        description:
          "Un'esperienza interattiva per il Museo Corbeta Esmeralda, con animazioni, mappe e attività sul mare e sui porti del Cile. Ho guidato un piccolo team e incontrato il cliente per definire l'ambito.",
      },
      "toro-de-piedra": {
        role: "Team lead e programmatore (Unity)",
        description:
          "Un'attività interattiva con Kinect per il vino Toro de Piedra: il pubblico partecipava pigiando l'uva davanti a uno schermo. Ho guidato un piccolo team e incontrato il cliente per definire l'ambito.",
      },
      "dr-panda-school": {
        role: "Programmatore (porting)",
        description:
          "Un gioco per bambini di Dr. Panda nella versione web. Ho partecipato al porting del gioco da Unity (C#) a Cocos Creator (TypeScript).",
      },
    },
  },
  contact: {
    title: "Contatti",
    introGithub: "Scopri altri miei lavori su GitHub.",
    introEmail: "Domande, idee o commenti su un'app? Scrivimi.",
    github: "GitHub · bbastiann",
  },
  footer: { country: "Cile", privacy: "Informativa sulla privacy" },
  apps: {
    motivzen: {
      tagline: "Una frase stoica per ogni giorno",
      description:
        "Ogni giorno una frase breve e potente ispirata allo stoicismo, nell'app e in un widget nella schermata iniziale. Citazioni di Marco Aurelio, Seneca, Epitteto e altri, massime originali, promemoria giornaliero facoltativo e 8 lingue.",
    },
    aguita: {
      tagline: "Il tuo promemoria per bere acqua",
      description:
        "Registra ogni bicchiere con un tocco e segui i progressi verso l'obiettivo del giorno, con cronologia, serie e una curiosità sull'idratazione ogni giorno. Con promemoria gentili nei tuoi orari e un widget per la schermata iniziale.",
    },
    kaizen: {
      tagline: "Migliora un po' ogni giorno",
      description:
        "Un tracker di abitudini minimalista e accogliente. Spunta la tua lista quotidiana, costruisci serie e guarda i progressi per settimana, mese e anno. Include abitudini da abbandonare, categorie colorate e widget nella schermata iniziale.",
    },
    toki: {
      tagline: "Pomodoro sereno per studiare",
      description:
        "Un timer di concentrazione dall'atmosfera accogliente. Pomodoro, conto alla rovescia e cronometro, con orologi digitale, ad anello o analogico, temi chiaro e scuro e statistiche delle tue sessioni di focus.",
    },
    danjiki: {
      tagline: "Il tuo diario del digiuno intermittente",
      description:
        "Registra il tuo digiuno con un cronometro e piani come 16-8 o 18-6. Scopri le 11 fasi del corpo mentre digiuni, annota il tuo peso e segui la tua evoluzione. Con widget e avvisi a ogni nuova fase. Disponibile in 8 lingue.",
    },
    "bolsillo-claro": {
      tagline: "Spese e carte, chiare",
      description:
        "Controlla il plafond delle tue carte e le piccole spese: quanto ti resta, date di chiusura e pagamento, obiettivo mensile, spese ricorrenti, acquisti a rate e backup su file. Disponibile in 8 lingue.",
    },
  },
}
