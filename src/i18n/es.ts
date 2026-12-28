import type { Dictionary } from "./types"

export const es: Dictionary = {
  meta: {
    title: "Creative Island Software · Apps simples y sin cuentas",
    description:
      "Creative Island Software: apps móviles simples, bonitas y sin cuentas. Kaizen, Toki, Danjiki y Kakeibo, desarrolladas por Bastián Berríos en Chile.",
  },
  nav: { label: "Principal", about: "Acerca de", projects: "Apps", contact: "Contacto", collabs: "Proyectos" },
  hero: {
    eyebrow: "Desarrollo independiente · Chile",
    titleLine1: "Apps simples,",
    titleLine2: "bonitas y sin cuentas.",
    ctaProjects: "Ver mis apps",
    ctaContact: "Contacto",
    iconsLabel: "Mis apps",
  },
  about: {
    title: "Acerca de",
    paragraphs: [
      "Soy Bastián Berríos, Ingeniero Civil Informático de Chile, con más de 5 años de experiencia en desarrollo de software y videojuegos. Creative Island Software es mi estudio independiente: una isla pequeña donde hago apps simples, bonitas y que respetan tu privacidad.",
      "He participado en el ciclo completo de un producto: requerimientos, diseño, programación, pruebas y mantenimiento. Mis apps usan React, TypeScript y Tauri, no piden cuentas y guardan tus datos solo en tu dispositivo.",
      "El nombre Creative Island Software nació en mi primer año de universidad, al crear una empresa ficticia para una asignatura. Siempre he creído que un proyecto, para hacerse realidad, necesita nombre y apellido. Mi meta es convertirlo pronto en una empresa real.",
    ],
    values: [
      { title: "Sin cuentas", text: "Abres la app y la usas. Nada de registros ni contraseñas." },
      { title: "Datos en tu dispositivo", text: "Todo se guarda localmente; no hay servidores propios." },
      { title: "Hechas con cariño", text: "Interfaces cuidadas, claras y sin distracciones." },
    ],
  },
  projects: {
    title: "Apps",
    intro: "Apps hechas con React, TypeScript y Tauri, con capa nativa en Android.",
    published: "Publicada",
    development: "En desarrollo",
    play: "Ver en Google Play",
    allOnPlay: "Ver todas mis apps en Google Play",
    zoom: "Ampliar: {alt}",
    close: "Cerrar",
    chipsLabel: "Plataformas y tecnología",
    shotAlt: "{app}: captura {n}",
  },
  collabs: {
    title: "Proyectos",
    intro: "Videojuegos, experiencias interactivas y programas en los que he trabajado como programador.",
    visit: "Ver proyecto",
    credit: "Imagen oficial del juego, © de sus titulares.",
    creditCapture: "Imagen tomada de un video del proyecto.",
    independent: "Proyecto independiente",
    items: {
      "empresa-agricola": {
        role: "Creador y desarrollador",
        description:
          "Programa de escritorio para administrar las fichas de los trabajadores de una empresa agrícola. Reemplaza datos repartidos en miles de contratos en Word por una ficha única por persona, con búsqueda por nombre o RUT, importación y exportación CSV y respaldos automáticos. Funciona sin internet.",
        credit: "Las personas que aparecen en la captura son inventadas.",
      },
      "under-roots": {
        role: "Desarrollador (Godot)",
        description:
          "Plataformas 3D de coleccionables con elementos de acción y sigilo, de estética retro y movimiento moderno. Desarrollé la lógica de plataformas y físicas, un sistema de checkpoints con manejo de estados y las mecánicas de interacción y control del jugador.",
      },
      "tormented-souls": {
        role: "Programador de videojuegos",
        description:
          "Aventura de terror y supervivencia con cámara fija, inspirada en los clásicos del género y disponible en Steam. Participé en su programación.",
      },
      "revenant-souls": {
        role: "Programador líder y diseño de juego",
        description:
          "Juego de supervivencia y exploración en un mundo abierto 2D, con muerte permanente y resurrección a cambio de sacrificios. Lideré su desarrollo: escribí el documento de diseño (GDD), gestioné las reuniones del equipo, apoyé la planificación y diseñé nuevas mecánicas.",
      },
      "museo-corbeta-esmeralda": {
        role: "Líder de equipo y programador (Unity)",
        description:
          "Experiencia interactiva para el Museo Corbeta Esmeralda, con animaciones, mapas y actividades sobre el mar y los puertos de Chile. Lideré un equipo pequeño y me reuní con el cliente para definir el alcance.",
      },
      "toro-de-piedra": {
        role: "Líder de equipo y programador (Unity)",
        description:
          "Actividad interactiva con Kinect para el vino Toro de Piedra: el público participaba pisando uvas frente a una pantalla. Lideré un equipo pequeño y me reuní con el cliente para definir el alcance.",
      },
      "dr-panda-school": {
        role: "Programador (migración)",
        description:
          "Juego infantil de Dr. Panda en su versión web. Participé en la migración del juego de Unity (C#) a Cocos Creator (TypeScript).",
      },
    },
  },
  contact: {
    title: "Contacto",
    introGithub: "Encuentra más de mi trabajo en GitHub.",
    introEmail: "¿Dudas, ideas o comentarios sobre alguna app? Escríbeme.",
    github: "GitHub · bbastiann",
  },
  footer: { country: "Chile", privacy: "Política de privacidad" },
  apps: {
    motivzen: {
      tagline: "Una frase estoica para cada día",
      description:
        "Cada día, una frase breve y con fuerza inspirada en el estoicismo, en la app y en un widget de tu pantalla de inicio. Citas de Marco Aurelio, Séneca, Epicteto y más, máximas originales, recordatorio diario opcional y 8 idiomas.",
    },
    aguita: {
      tagline: "Tu recordatorio para beber agua",
      description:
        "Anota cada vaso con un toque y mira cómo avanzas hacia tu meta del día, con historial, rachas y un dato sobre hidratación cada día. Con recordatorios suaves en tu horario y un widget para la pantalla de inicio.",
    },
    kaizen: {
      tagline: "Mejora un poco cada día",
      description:
        "Un rastreador de hábitos minimalista y acogedor. Marca tu lista diaria, construye rachas y mira tu progreso por semana, mes y año. Incluye hábitos para dejar, categorías con color y widgets en la pantalla de inicio.",
    },
    toki: {
      tagline: "Pomodoro sereno para estudiar",
      description:
        "Un temporizador de concentración con estética cozy. Pomodoro, cuenta regresiva y cronómetro, con relojes digital, de anillo o analógico, temas claro y oscuro y estadísticas de tus sesiones de enfoque.",
    },
    danjiki: {
      tagline: "Tu registro de ayuno intermitente",
      description:
        "Registra tu ayuno con un cronómetro y planes como 16-8 o 18-6. Descubre las 11 etapas del cuerpo mientras ayunas, anota tu peso y sigue tu evolución. Con widget y avisos al cambiar de etapa. Disponible en 8 idiomas.",
    },
    "bolsillo-claro": {
      tagline: "Gastos y tarjetas, claros",
      description:
        "Controla el cupo de tus tarjetas de crédito y tus gastos hormiga: cuánto te queda, fechas de cierre y de pago, meta mensual, gastos recurrentes, cuotas y respaldo en un archivo. Disponible en 8 idiomas.",
    },
  },
}
