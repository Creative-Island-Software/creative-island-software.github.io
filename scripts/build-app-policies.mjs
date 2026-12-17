// Genera la política de privacidad PROPIA de cada app (una página por idioma) a partir de
// scripts/policies/<app>.json.
//   Español -> public/privacy/<app>.html          (la URL que va en Play Console)
//   Resto   -> public/privacy/<app>-<idioma>.html
// Uso: npm run policies
import { mkdirSync, readFileSync, writeFileSync } from "node:fs"
import { fileURLToPath } from "node:url"
import { dirname, join } from "node:path"

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..")
const OUT_DIR = join(ROOT, "public", "privacy")
const DATA_DIR = join(ROOT, "scripts", "policies")
const SITE_URL = "https://creative-island-software.github.io"

const APPS = ["kaizen", "toki", "danjiki", "bolsillo-claro", "aguita", "motivzen"]

const LANGS = [
  { code: "es", name: "Español", back: "← Volver a Creative Island Software" },
  { code: "en", name: "English", back: "← Back to Creative Island Software" },
  { code: "pt", name: "Português (Brasil)", back: "← Voltar à Creative Island Software" },
  { code: "fr", name: "Français", back: "← Retour à Creative Island Software" },
  { code: "de", name: "Deutsch", back: "← Zurück zu Creative Island Software" },
  { code: "it", name: "Italiano", back: "← Torna a Creative Island Software" },
  { code: "ja", name: "日本語", back: "← Creative Island Software に戻る" },
  { code: "ko", name: "한국어", back: "← Creative Island Software로 돌아가기" },
]

export const fileName = (app, code) => (code === "es" ? `${app}.html` : `${app}-${code}.html`)

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;")

/** Convierte URLs y correos del texto (ya escapado) en enlaces. */
function linkify(text) {
  return esc(text)
    .replace(/https?:\/\/[^\s)）」。、]+/g, (m) => {
      const url = m.replace(/[.,;:]+$/, "")
      const rest = m.slice(url.length)
      return `<a href="${url}" target="_blank" rel="noopener noreferrer">${url}</a>${rest}`
    })
    .replace(/[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g, (m) => `<a href="mailto:${m}">${m}</a>`)
}

function body(blocks) {
  const out = []
  let inList = false
  for (const b of blocks) {
    if (b.t !== "li" && inList) {
      out.push("    </ul>")
      inList = false
    }
    if (b.t === "li") {
      if (!inList) {
        out.push("    <ul>")
        inList = true
      }
      out.push(`      <li>${linkify(b.x)}</li>`)
    } else if (b.t === "h") {
      out.push(`    <h2>${esc(b.x)}</h2>`)
    } else {
      out.push(`    <p>${linkify(b.x)}</p>`)
    }
  }
  if (inList) out.push("    </ul>")
  return out.join("\n")
}

const STYLE = `
    :root { --bg:#0b1220; --surface:#131c2e; --border:#22304d; --text:#e8edf6; --muted:#a6b2c8; --teal:#2dd9a8; }
    * { box-sizing: border-box; }
    body { margin:0; background:var(--bg); color:var(--text); line-height:1.7;
           font-family:'Segoe UI',system-ui,-apple-system,Roboto,'Helvetica Neue',Arial,sans-serif; }
    main { max-width: 760px; margin: 0 auto; padding: 40px 20px 64px; }
    a { color: var(--teal); overflow-wrap: anywhere; }
    h1 { font-size: clamp(1.7rem, 5vw, 2.3rem); line-height:1.2; margin: 24px 0 8px; }
    h2 { font-size: 1.25rem; margin: 36px 0 8px; }
    p, li { color: var(--muted); }
    ul { padding-left: 1.2rem; }
    .top { display:flex; flex-wrap:wrap; gap:12px 20px; align-items:center; justify-content:space-between; }
    .back { text-decoration:none; font-size:.95rem; }
    .langs { display:flex; flex-wrap:wrap; gap:6px 14px; font-size:.9rem; }
    .langs a { text-decoration:none; color:var(--muted); }
    .langs a:hover { color:var(--text); }
    .langs strong { color:var(--text); }
    .meta { color: var(--muted); font-size:.95rem; }
    footer { margin-top: 48px; padding-top: 20px; border-top: 1px solid var(--border); color: var(--muted); font-size:.9rem; }
`

function page(app, data, lang) {
  const d = data[lang.code]
  const available = LANGS.filter((l) => data[l.code])
  const alternates = available
    .map((l) => `  <link rel="alternate" hreflang="${l.code}" href="${SITE_URL}/privacy/${fileName(app, l.code)}" />`)
    .join("\n")
  const switcher =
    available.length > 1
      ? `      <nav class="langs" aria-label="Language / Idioma">
        ${available
          .map((l) =>
            l.code === lang.code
              ? `<strong>${l.name}</strong>`
              : `<a href="/privacy/${fileName(app, l.code)}" hreflang="${l.code}" lang="${l.code}">${l.name}</a>`,
          )
          .join("\n        ")}
      </nav>`
      : ""
  const title = `${d.title} · Creative Island Software`
  return `<!doctype html>
<html lang="${lang.code}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(d.title)} · Creative Island Software" />
  <meta name="robots" content="index, follow" />
  <meta name="theme-color" content="#0b1220" />
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  <link rel="canonical" href="${SITE_URL}/privacy/${fileName(app, lang.code)}" />
${alternates}
  <style>${STYLE}  </style>
</head>
<body>
  <main>
    <div class="top">
      <a class="back" href="/">${lang.back}</a>
${switcher}
    </div>
    <h1>${esc(d.title)}</h1>
    <p class="meta">${esc(d.updated)}</p>

${body(d.blocks)}

    <footer>© Creative Island Software</footer>
  </main>
</body>
</html>
`
}

mkdirSync(OUT_DIR, { recursive: true })
for (const app of APPS) {
  const data = JSON.parse(readFileSync(join(DATA_DIR, `${app}.json`), "utf8"))
  for (const lang of LANGS) {
    if (!data[lang.code]) continue
    writeFileSync(join(OUT_DIR, fileName(app, lang.code)), page(app, data, lang), "utf8")
    console.log("OK", `privacy/${fileName(app, lang.code)}`)
  }
}
