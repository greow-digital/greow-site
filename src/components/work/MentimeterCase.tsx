import { Fragment } from 'react'
import Link from 'next/link'
import type { Translations } from '@/lib/translations'
import { workBase, engagementKind, engagementKindLabel, type Lang } from '@/lib/work'
import type { MentimeterCase, MentimeterScene } from '@/lib/mentimeter'
import Footer from '@/components/Footer'
import { GrowthshipHero, SystemScene, ExampleScene, InterfacesScene, ReviewScene, InsightsScene, RoadmapScene, MapScene, OpportunityScene } from './MentimeterScenes'

const scenes: Record<MentimeterScene, typeof SystemScene> = {
  system: SystemScene,
  example: ExampleScene,
  map: MapScene,
  opportunity: OpportunityScene,
  interfaces: InterfacesScene,
  review: ReviewScene,
  roadmap: RoadmapScene,
  insights: InsightsScene,
}

// "One query. *Two articles.*" → the marked phrase in the italic accent
const accent = (title: string) =>
  title.split('*').map((part, i) => (i % 2 ? <em key={i}>{part}</em> : <Fragment key={i}>{part}</Fragment>))

export default function MentimeterCaseView({ t, lang, data }: { t: Translations; lang: Lang; data: MentimeterCase }) {
  const home = lang === 'en' ? '/' : '/sv/'
  const kind = engagementKind[data.slug]

  return (
    <>
      {/* HERO */}
      <section className="case-hero accent-jungle mt-hero">
        <div className="container mt-hero-grid">
          <div>
            <Link href={workBase[lang]} className="case-back">
              ← {t.nav.work}
            </Link>
            <p className="case-eyebrow">
              <span className={`case-type type-${kind}`}>{engagementKindLabel[lang][kind]}</span>
              <span className="case-eyebrow-client">{data.client}</span>
            </p>
            <h1>{accent(data.title)}</h1>
            <p className="case-intro">{data.intro}</p>
          </div>
          <GrowthshipHero lang={lang} />
          <dl className="case-meta">
            {data.meta.map((m) => (
              <div key={m.label}>
                <dt>{m.label}</dt>
                <dd>{m.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* STORY: text, then the scene that shows it. The loop and the roadmap are
          narrow, so they sit beside their text instead of below. */}
      {data.sections.map((s, i) => {
        const Scene = s.scene && scenes[s.scene.key]
        const beside = s.scene?.key === 'insights' || s.scene?.key === 'roadmap'
        return (
          <section key={s.title} className={`section mt-section${beside ? ' is-beside' : ''}`}>
            <div className="container">
              <div className="case-overview">
                <p className="mt-index reveal" aria-hidden="true">
                  <b>{String(i + 1).padStart(2, '0')}</b>/ {String(data.sections.length).padStart(2, '0')}
                </p>
                <h2 className="reveal">{accent(s.title)}</h2>
                <div className="case-overview-body reveal">
                  {s.body.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
                {s.cards && (
                  <ol className="mt-limits">
                    {s.cards.map((card) => (
                      <li key={card.title} className="reveal">
                        <h3>{card.title}</h3>
                        <p>{card.body}</p>
                      </li>
                    ))}
                  </ol>
                )}
                {Scene && (
                  <figure className="mt-figure reveal" role="img" aria-label={s.scene!.alt}>
                    <Scene lang={lang} />
                  </figure>
                )}
              </div>
            </div>
          </section>
        )
      })}

      {/* CTA */}
      <section className="cta-section case-cta">
        <div className="container">
          <h2 className="reveal">{data.cta.heading}</h2>
          <a href={`${home}#book`} className="btn btn-primary reveal">
            {data.cta.button}
          </a>
          <div className="service-cta-links reveal">
            <Link href={data.cta.service.href}>{data.cta.service.label} →</Link>
          </div>
        </div>
      </section>

      <Footer t={t} lang={lang} />
    </>
  )
}
