export type Lang = "es" | "en" | "pt" | "fr" | "de" | "it" | "ja" | "ko"

export type CollabSlug = "under-roots" | "tormented-souls" | "museo-corbeta-esmeralda" | "toro-de-piedra" | "revenant-souls" | "dr-panda-school"

export type AppSlug = "kaizen" | "toki" | "danjiki" | "bolsillo-claro" | "aguita" | "motivzen"

export interface AppText {
  tagline: string
  description: string
  /** Aviso opcional (por ejemplo, que la app solo existe en español). */
  note?: string
}

export interface Dictionary {
  meta: { title: string; description: string }
  nav: { label: string; about: string; projects: string; contact: string; collabs: string }
  hero: {
    eyebrow: string
    titleLine1: string
    titleLine2: string
    lead: string
    ctaProjects: string
    ctaContact: string
    iconsLabel: string
  }
  about: {
    title: string
    paragraphs: [string, string]
    values: { title: string; text: string }[]
  }
  projects: {
    title: string
    intro: string
    published: string
    development: string
    play: string
    allOnPlay: string
    /** Plantilla con {alt}. */
    zoom: string
    close: string
    chipsLabel: string
    /** Plantilla con {app} y {n}. */
    shotAlt: string
  }
  collabs: {
    title: string
    intro: string
    visit: string
    credit: string
    creditCapture: string
    items: Record<CollabSlug, { role: string; description: string }>
  }
  contact: { title: string; introGithub: string; introEmail: string; github: string }
  footer: { country: string; privacy: string }
  apps: Record<AppSlug, AppText>
}
