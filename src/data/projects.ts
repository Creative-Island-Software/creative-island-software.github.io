import type { AppSlug, Lang } from "../i18n"

export type ProjectStatus = "published" | "development"

export interface Project {
  slug: AppSlug
  name: string
  tech: string[]
  platforms: string[]
  status: ProjectStatus
  /** Enlace a Google Play. Si está vacío no se muestra el botón. */
  playUrl: string
  /** Color de acento de la tarjeta (tomado de la paleta de cada app). */
  accent: string
  icon: string
  /** Idiomas en los que existe la política de privacidad de esta app (en español siempre hay). */
  policyLangs: Lang[]
  /** Nombres de archivo de las capturas (en /assets/<slug>/). Están en inglés, salvo Kakeibo (antes Bolsillo Claro; conserva el slug bolsillo-claro, que usan la app y Play). */
  shots: string[]
}

// Los textos (eslogan, descripción, avisos) viven en src/i18n, uno por idioma.
export const projects: Project[] = [
  {
    slug: "kaizen",
    name: "Kaizen",
    tech: ["React", "TypeScript", "Tauri", "Kotlin"],
    platforms: ["Android", "Windows"],
    status: "published",
    playUrl: "https://play.google.com/store/apps/details?id=com.creativeislandsoftware.kaizen",
    accent: "#e2705a",
    icon: "/assets/kaizen/icon.webp",
    policyLangs: ["es", "en", "pt", "fr", "de", "it", "ja", "ko"],
    shots: ["hoy", "progreso", "hoy-oscuro"],
  },
  {
    slug: "toki",
    name: "Toki",
    tech: ["React", "TypeScript", "Tauri", "Kotlin"],
    platforms: ["Android", "Windows"],
    status: "published",
    playUrl: "https://play.google.com/store/apps/details?id=com.creativeislandsoftware.toki",
    accent: "#dc9468",
    icon: "/assets/toki/icon.webp",
    policyLangs: ["es", "en", "pt", "fr", "de", "it", "ja", "ko"],
    shots: ["pomodoro", "analogico", "estadisticas"],
  },
  {
    slug: "danjiki",
    name: "Danjiki",
    tech: ["React", "TypeScript", "Tauri", "Kotlin"],
    platforms: ["Android", "Windows"],
    status: "published",
    playUrl: "https://play.google.com/store/apps/details?id=com.creativeislandsoftware.danjiki",
    accent: "#2dd9a8",
    icon: "/assets/danjiki/icon.webp",
    policyLangs: ["es", "en", "pt", "fr", "de", "it", "ja", "ko"],
    shots: ["ayuno", "etapas", "progreso"],
  },
  {
    slug: "bolsillo-claro",
    name: "Kakeibo",
    tech: ["React", "TypeScript", "Tauri", "Kotlin"],
    platforms: ["Android", "Windows"],
    status: "published",
    playUrl: "https://play.google.com/store/apps/details?id=com.creativeislandsoftware.bolsilloclaro",
    accent: "#22c55e",
    icon: "/assets/bolsillo-claro/icon.webp",
    policyLangs: ["es"],
    shots: ["tarjetas", "gastos", "oscuro"],
  },
  {
    slug: "aguita",
    name: "Aguita",
    tech: ["React", "TypeScript", "Tauri", "Kotlin"],
    platforms: ["Android"],
    status: "published",
    playUrl: "https://play.google.com/store/apps/details?id=com.creativeislandsoftware.aguita",
    accent: "#4aa8de",
    icon: "/assets/aguita/icon.webp",
    policyLangs: ["es", "en", "pt", "fr", "de", "it", "ja", "ko"],
    shots: ["hoy", "historial", "hoy-oscuro"],
  },
  {
    slug: "motivzen",
    name: "MotivZen",
    tech: ["React", "TypeScript", "Tauri", "Kotlin"],
    platforms: ["Android"],
    status: "published",
    playUrl: "https://play.google.com/store/apps/details?id=com.creativeislandsoftware.motivzen",
    accent: "#f2a93b",
    icon: "/assets/motivzen/icon.webp",
    policyLangs: ["es", "en", "pt", "fr", "de", "it", "ja", "ko"],
    shots: ["hoy", "explorar", "hoy-oscuro"],
  },
]

export const shotSrc = (slug: AppSlug, file: string) => `/assets/${slug}/${file}.webp`

/** Abre la ficha de Google Play en el idioma elegido (parámetro hl). */
export function playUrlFor(url: string, hl: string): string {
  const u = new URL(url)
  u.searchParams.set("hl", hl)
  return u.toString()
}

/** Política de privacidad propia de la app, en el idioma elegido; si no existe, en inglés y, si tampoco, en español. */
export function policyHref(slug: AppSlug, lang: Lang, available: Lang[]): string {
  const l = available.includes(lang) ? lang : available.includes("en") ? "en" : "es"
  return l === "es" ? `/privacy/${slug}.html` : `/privacy/${slug}-${l}.html`
}
