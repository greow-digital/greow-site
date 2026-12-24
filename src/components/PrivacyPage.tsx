import Nav from '@/components/Nav'
import ScrollReveal from '@/components/ScrollReveal'
import Footer from '@/components/Footer'
import { translations } from '@/lib/translations'
import { privacy, privacyJsonLd, type PrivacyTable } from '@/lib/privacy'
import type { Lang } from '@/lib/work'

// On phones each row becomes a card, and data-label carries the column name.
function Table({ head, rows }: PrivacyTable) {
  return (
    <table className="privacy-table">
      <thead>
        <tr>{head.map((h) => <th key={h} scope="col">{h}</th>)}</tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row[0]}>
            {row.map((cell, i) => (
              <td key={i} data-label={head[i]}>
                <span dangerouslySetInnerHTML={{ __html: cell }} />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export default function PrivacyPage({ lang }: { lang: Lang }) {
  const t = translations[lang]
  const c = privacy[lang]
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(privacyJsonLd(lang)) }} />
      <Nav t={t.nav} lang={lang} />
      <main id="main">
        <section className="service-hero">
          <div className="container">
            <p className="section-label">{c.kicker}</p>
            <h1>{c.h1}</h1>
            <p className="service-sub">{c.sub}</p>
          </div>
        </section>
        <div className="container privacy">
          {c.sections.map((s) => (
            <section key={s.heading}>
              <h2>{s.heading}</h2>
              {s.blocks.map((b, i) =>
                'table' in b ? <Table key={i} {...b.table} /> : <div key={i} className="privacy-text" dangerouslySetInnerHTML={{ __html: b.html }} />,
              )}
            </section>
          ))}
          <p className="privacy-updated">{c.updated}</p>
        </div>
      </main>
      <Footer t={t} lang={lang} />
      <ScrollReveal />
    </>
  )
}
