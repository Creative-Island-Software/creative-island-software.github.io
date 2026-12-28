import type { Dictionary } from "./types"

export const en: Dictionary = {
  meta: {
    title: "Creative Island Software · Simple apps, no accounts",
    description:
      "Creative Island Software: simple, beautiful mobile apps with no accounts. Kaizen, Toki, Danjiki and Kakeibo, developed by Bastián Berríos in Chile.",
  },
  nav: { label: "Main", about: "About", projects: "Apps", contact: "Contact", collabs: "Projects" },
  hero: {
    eyebrow: "Independent development · Chile",
    titleLine1: "Simple apps,",
    titleLine2: "beautiful and account-free.",
    ctaProjects: "See my apps",
    ctaContact: "Contact",
    iconsLabel: "My apps",
  },
  about: {
    title: "About",
    paragraphs: [
      "I'm Bastián Berríos, a computer science engineer (Ingeniero Civil Informático) from Chile with over 5 years of experience in software and video game development. Creative Island Software is my independent studio: a small island where I make simple, beautiful apps that respect your privacy.",
      "I've been part of the full product cycle: requirements, design, programming, testing and maintenance. My apps use React, TypeScript and Tauri, don't ask for accounts and keep your data only on your device.",
      "The name Creative Island Software was born in my first year at university, when I created a fictional company for a course. I have always believed that for a project to become real, it needs a first and last name. My goal is to turn it into a real company soon.",
    ],
    values: [
      { title: "No accounts", text: "Open the app and use it. No sign-ups, no passwords." },
      { title: "Data on your device", text: "Everything is stored locally; there are no servers of our own." },
      { title: "Made with care", text: "Carefully designed, clear interfaces without distractions." },
    ],
  },
  projects: {
    title: "Apps",
    intro: "Apps built with React, TypeScript and Tauri, with a native layer on Android.",
    published: "Published",
    development: "In development",
    play: "Get it on Google Play",
    allOnPlay: "See all my apps on Google Play",
    zoom: "Enlarge: {alt}",
    close: "Close",
    chipsLabel: "Platforms and technology",
    shotAlt: "{app}: screenshot {n}",
  },
  collabs: {
    title: "Projects",
    intro: "Video games, interactive experiences and software I've worked on as a programmer.",
    visit: "View project",
    credit: "Official game image, © its respective owners.",
    creditCapture: "Image taken from a video of the project.",
    independent: "Independent project",
    items: {
      "empresa-agricola": {
        role: "Creator and developer",
        description:
          "A desktop program for managing the worker records of an agricultural company. It replaces data scattered across thousands of Word contracts with a single record per person, with search by name or RUT (Chile's national ID number), CSV import and export and automatic backups. It works offline.",
        credit: "The interface is in Spanish. The people in the screenshot are fictional.",
      },
      "under-roots": {
        role: "Developer (Godot)",
        description:
          "A 3D collectathon platformer with action and stealth elements, with a retro feel and modern movement. I built the platforming and physics, a checkpoint system with state management, and the interaction and player-control mechanics.",
      },
      "tormented-souls": {
        role: "Game programmer",
        description:
          "A fixed-camera survival horror adventure inspired by the classics of the genre, available on Steam. I took part in its programming.",
      },
      "revenant-souls": {
        role: "Lead programmer and game design",
        description:
          "A survival and exploration game in a 2D open world, with permanent death and resurrection through sacrifices. I led its development: I wrote the game design document (GDD), ran team meetings, supported planning and designed new mechanics.",
      },
      "museo-corbeta-esmeralda": {
        role: "Team lead and programmer (Unity)",
        description:
          "An interactive experience for the Corbeta Esmeralda Museum, with animations, maps and activities about the sea and the ports of Chile. I led a small team and met with the client to define the scope.",
      },
      "toro-de-piedra": {
        role: "Team lead and programmer (Unity)",
        description:
          "An interactive Kinect activity for Toro de Piedra wine: visitors took part by stomping grapes in front of a screen. I led a small team and met with the client to define the scope.",
      },
      "dr-panda-school": {
        role: "Programmer (port)",
        description:
          "A Dr. Panda game for kids, in its web version. I took part in porting the game from Unity (C#) to Cocos Creator (TypeScript).",
      },
    },
  },
  contact: {
    title: "Contact",
    introGithub: "Find more of my work on GitHub.",
    introEmail: "Questions, ideas or feedback about an app? Write to me.",
    github: "GitHub · bbastiann",
  },
  footer: { country: "Chile", privacy: "Privacy policy" },
  apps: {
    motivzen: {
      tagline: "A Stoic quote for every day",
      description:
        "Every day, a short, powerful quote inspired by Stoicism, in the app and in a home-screen widget. Quotes from Marcus Aurelius, Seneca, Epictetus and more, original maxims, an optional daily reminder and 8 languages.",
    },
    aguita: {
      tagline: "Your reminder to drink water",
      description:
        "Log each glass with one tap and see your progress toward the daily goal, with history, streaks and a hydration fact every day. With gentle reminders on your schedule and a home-screen widget.",
    },
    kaizen: {
      tagline: "Get a little better every day",
      description:
        "A minimalist, cozy habit tracker. Check off your daily list, build streaks and see your progress by week, month and year. Includes habits to quit, colored categories and home-screen widgets.",
    },
    toki: {
      tagline: "A calm Pomodoro for studying",
      description:
        "A focus timer with a cozy feel. Pomodoro, countdown and stopwatch, with digital, ring or analog clocks, light and dark themes, and stats for your focus sessions.",
    },
    danjiki: {
      tagline: "Your intermittent fasting log",
      description:
        "Log your fast with a timer and plans like 16-8 or 18-6. Discover the 11 stages your body goes through while you fast, log your weight and follow your progress. With a widget and alerts when you reach a new stage. Available in 8 languages.",
    },
    "bolsillo-claro": {
      tagline: "Expenses and cards, made clear",
      description:
        "Track your credit card limits and small expenses: what you have left, closing and payment dates, a monthly goal, recurring expenses, installments and a backup file. Available in 8 languages.",
    },
  },
}
