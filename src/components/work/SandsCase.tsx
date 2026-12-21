import { Fragment } from 'react'
import Link from 'next/link'
import type { Translations } from '@/lib/translations'
import { workBase, engagementKind, engagementKindLabel, type Lang } from '@/lib/work'
import type { SandsCase, SandsScene } from '@/lib/sands'
import Footer from '@/components/Footer'
import { SandsHero, MapScene, FlowScene, PriceScene, ProofScene, ReviewScene, ResultsScene, ModelScene, RoadmapScene } from './SandsScenes'

const scenes: Record<SandsScene, typeof ResultsScene> = {
  map: MapScene,
  flow: FlowScene,
  price: PriceScene,
  proof: ProofScene,
  review: ReviewScene,
  results: ResultsScene,
  model: ModelScene,
  roadmap: RoadmapScene,
}

// "Six times more *enquiries.*" → the marked phrase in the italic accent
const accent = (title: string) =>
  title.split('*').map((part, i) => (i % 2 ? <em key={i}>{part}</em> : <Fragment key={i}>{part}</Fragment>))

// Same story layout as MentimeterCase, with Sands' own hero and scenes.
export default function SandsCaseView({ t, lang, data }: { t: Translations; lang: Lang; data: SandsCase }) {
  const home = lang === 'en' ? '/' : '/sv/'
  const kind = engagementKind[data.slug]

  return (
    <>
      {/* HERO */}
      <section className="case-hero accent-jungle mt-hero sd-hero">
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
          <SandsHero lang={lang} />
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

      {/* STORY: text, then the cards and/or the scene that shows it. The
          billing model and the roadmap are narrow, so they sit beside it. */}
      {data.sections.map((s, i) => {
        const Scene = s.scene && scenes[s.scene.key]
        const beside = s.scene?.key === 'model' || s.scene?.key === 'roadmap'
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
                  <ol className={`mt-limits${s.cards.length % 4 === 0 ? ' sd-four' : ''}`}>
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
