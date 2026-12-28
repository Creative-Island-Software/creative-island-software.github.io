import type { CollabSlug, Lang } from "../i18n"

export interface Collab {
  slug: CollabSlug
  name: string
  /** Vacío en los proyectos propios: se muestra «Proyecto independiente». */
  studio?: string
  /** Años en los que participé, según mi CV. */
  years: string
  /** Plataforma, solo si la página del proyecto la indica. */
  platform?: string
  /** Imagen oficial del proyecto (copia optimizada en /assets/collabs/). */
  image: string
  /** Vacío si el proyecto no tiene página pública: no se muestra el botón. */
  url?: string
  /** La imagen es un fotograma de un video propio del proyecto. */
  ownCapture?: boolean
  /** La imagen es una captura de pantalla que conviene poder ampliar. */
  zoom?: boolean
}

// Textos de rol y descripción: src/i18n (un diccionario por idioma).
export const collabs: Collab[] = [
  {
    slug: "revenant-souls",
    image: "/assets/collabs/revenant-souls.webp",
    name: "Revenant Souls",
    studio: "BCS Studios",
    years: "2024–2025",
    url: "https://bcs-studios.com/revenant-souls/",
  },
  {
    slug: "under-roots",
    image: "/assets/collabs/under-roots.webp",
    name: "Under Roots",
    studio: "Slime Team",
    years: "2026",
    platform: "PC",
    url: "https://www.slimeteam.com/games/under-roots",
  },
  {
    slug: "tormented-souls",
    image: "/assets/collabs/tormented-souls.webp",
    name: "Tormented Souls",
    studio: "Abstract Digital",
    years: "2021–2023",
    platform: "PC · Steam",
    url: "https://store.steampowered.com/app/1367590/Tormented_Souls/",
  },
  {
    slug: "museo-corbeta-esmeralda",
    image: "/assets/collabs/museo-corbeta-esmeralda.webp",
    name: "Museo Corbeta Esmeralda",
    studio: "Abstract Digital",
    years: "2021–2023",
    platform: "Unity",
    ownCapture: true,
  },
  {
    slug: "toro-de-piedra",
    image: "/assets/collabs/toro-de-piedra.webp",
    name: "Toro de Piedra",
    studio: "Abstract Digital",
    years: "2021–2023",
    platform: "Unity · Kinect",
    ownCapture: true,
  },
  {
    slug: "dr-panda-school",
    image: "/assets/collabs/dr-panda-school.webp",
    name: "Dr. Panda School",
    studio: "Abstract Digital",
    years: "2020",
    platform: "Web",
    url: "https://www.minijuegos.com/juego/dr-panda-school",
  },
  {
    slug: "empresa-agricola",
    image: "/assets/collabs/empresa-agricola.webp",
    name: "Empresa Agrícola",
    years: "2026",
    platform: "Windows · Tauri · Rust",
    zoom: true,
  },
]

// Idioma de la tienda de Steam para cada idioma del sitio.
const STEAM_LANG: Record<Lang, string> = {
  es: "spanish",
  en: "english",
  pt: "brazilian",
  fr: "french",
  de: "german",
  it: "italian",
  ja: "japanese",
  ko: "koreana",
  zh: "schinese",
}

/** URL del proyecto; en Steam abre la ficha en el idioma elegido. */
export function collabUrl(url: string, lang: Lang): string {
  const u = new URL(url)
  if (u.hostname === "store.steampowered.com") u.searchParams.set("l", STEAM_LANG[lang])
  return u.toString()
}
