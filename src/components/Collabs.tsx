import { collabUrl, collabs } from "../data/collabs"
import { useLanguage } from "../i18n/LanguageContext"

export function Collabs() {
  const { t, lang } = useLanguage()

  return (
    <section className="section" id="participaciones">
      <div className="container">
        <h2>{t.collabs.title}</h2>
        <p className="section__intro">{t.collabs.intro}</p>
        <ul className="collabs">
          {collabs.map((c) => {
            const text = t.collabs.items[c.slug]
            return (
              <li key={c.slug} className="collab">
                <img className="collab__img" src={c.image} alt={c.name} width={640} height={360} loading="lazy" />
                <h3>{c.name}</h3>
                <p className="collab__role">{text.role}</p>
                <div className="chips">
                  <span className="chip chip--platform">{c.studio}</span>
                  <span className="chip">{c.years}</span>
                  {c.platform && <span className="chip">{c.platform}</span>}
                </div>
                <p className="collab__desc">{text.description}</p>
                {c.url && (
                  <a className="btn btn--small" href={collabUrl(c.url, lang)} target="_blank" rel="noopener noreferrer">
                    {t.collabs.visit} ↗
                  </a>
                )}
                <p className="collab__credit">{c.ownCapture ? t.collabs.creditCapture : t.collabs.credit}</p>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
