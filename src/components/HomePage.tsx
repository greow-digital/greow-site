import Link from 'next/link'
import type { Translations } from '@/lib/translations'
import { serviceNav, servicesFor, serviceUrl, isServiceAvailable } from '@/lib/services'
import { projects } from '@/lib/work'
import { capabilityLinks, plannedLink } from '@/lib/routes'
import CalEmbed from './CalEmbed'
import Footer from './Footer'
import {
  HeroVisual, FocusIllustration, StrategyIllustration, SystemsIllustration, ExecutionIllustration,
  Spark, SprintIllustration, stepGlyphs, type SparkKind,
} from './Illustrations'

// Feature icons — order matches features.items in translations
const featureIcons = [
  // Senior from day one — star / award
  <svg key="senior" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" width={22} height={22}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z" />
  </svg>,
  // Focus, not output — crosshair / target
  <svg key="focus" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" width={22} height={22}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1.5M12 19.5V21M3 12H1.5M22.5 12H21M17.03 6.97l-1.06 1.06M8.03 15.97l-1.06 1.06M17.03 17.03l-1.06-1.06M8.03 8.03 6.97 6.97M12 8.25a3.75 3.75 0 1 0 0 7.5 3.75 3.75 0 0 0 0-7.5Z" />
  </svg>,
  // Experiment-driven — beaker
  <svg key="experiment" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" width={22} height={22}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 0 1-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 0 1 4.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15M14.25 3.104c.251.023.501.05.75.082M19.8 15a2.25 2.25 0 0 1 .45 2.309l-1.87 5.162a.75.75 0 0 1-.704.479H6.324a.75.75 0 0 1-.704-.479L3.75 17.31A2.25 2.25 0 0 1 4.2 15h15.6Z" />
  </svg>,
  // The full funnel — chart bar
  <svg key="funnel" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" width={22} height={22}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z" />
  </svg>,
  // Flexible — arrows (refresh / cycle)
  <svg key="flexible" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" width={22} height={22}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99" />
  </svg>,
  // ICF-accredited coach — users / people
  <svg key="coach" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" width={22} height={22}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0 1 12 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 0 1 6 18.719m12 0a5.971 5.971 0 0 0-.941-3.197m0 0A5.995 5.995 0 0 0 12 12.75a5.995 5.995 0 0 0-5.058 2.772m0 0a3 3 0 0 0-4.681 2.72 8.986 8.986 0 0 0 3.74.477m.94-3.197a5.971 5.971 0 0 0-.94 3.197M15 6.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm6 3a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Zm-13.5 0a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Z" />
  </svg>,
]

const carouselLogos = [
  { src: '/assets/logo-dnb.svg', alt: 'DNB' },
  { src: '/assets/logo-funnel.svg', alt: 'Funnel' },
  { src: '/assets/logo-leadfeeder.svg', alt: 'Leadfeeder' },
  { src: '/assets/logo-happyvegan.svg', alt: 'Happy Vegan' },
  { src: '/assets/logo-ice.svg', alt: 'Ice' },
  { src: '/assets/logo-linkmobility.svg', alt: 'Link Mobility' },
  { src: '/assets/logo-mentimeter.svg', alt: 'Mentimeter' },
  { src: '/assets/logo-refapp.svg', alt: 'Refapp' },
  { src: '/assets/logo-rikstv.svg', alt: 'RiksTV' },
  { src: '/assets/logo-strim.svg', alt: 'Strim' },
  { src: '/assets/logo-telia.svg', alt: 'Telia' },
] as const

const LogoSet = ({ ariaHidden = false }: { ariaHidden?: boolean }) => (
  <>
    {carouselLogos.map((logo) => (
      <span key={logo.alt} className="logo-item" aria-hidden={ariaHidden || undefined}>
        <img
          src={logo.src}
          alt={ariaHidden ? '' : logo.alt}
          loading="lazy"
          decoding="async"
          height={40}
        />
      </span>
    ))}
  </>
)

interface HomePageProps {
  t: Translations
  lang: 'en' | 'sv'
}

// One illustration and one panel theme per capability (order = capabilities.items)
const capArt = [
  { Art: StrategyIllustration, theme: '' },
  { Art: SystemsIllustration, theme: ' is-dark' },
  { Art: ExecutionIllustration, theme: ' is-tint' },
]

// Decorative chart shape behind each proof stat (order = proof.stats)
const statSparks: SparkKind[] = ['up', 'step', 'hockey', 'down', 'step', 'up']

const css = (vars: Record<string, string | number>) => vars as React.CSSProperties

export default function HomePage({ t, lang }: HomePageProps) {
  const projectBySlug = (slug: string) => projects[lang].find((p) => p.slug === slug)
  const founderLink = plannedLink('founder', lang)
  const total = String(t.capabilities.items.length).padStart(2, '0')

  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="hero-bg" aria-hidden="true">
          <i className="aurora aurora-1" />
          <i className="aurora aurora-2" />
          <i className="aurora aurora-3" />
          <div className="hero-grid" />
        </div>

        <div className="hero-inner">
          <div className="hero-content">
            <div className="hero-badge"><span className="dot"></span> {t.hero.badge}</div>
            <h1>
              <span className="hero-line">{t.hero.h1a}</span>{' '}
              <span className="hero-line hero-line-2"><em>{t.hero.h1b}</em></span>
            </h1>
            <p className="hero-sub">{t.hero.sub}</p>
            <div className="hero-actions">
              <a href="#book" className="btn btn-primary">{t.hero.cta1}</a>
              <a href="#capabilities" className="btn btn-secondary">{t.hero.cta2}</a>
            </div>

            <div className="hero-founder">
              <img
                src="/assets/erik-oliva-werner-avatar.webp"
                alt={t.hero.founderName}
                className="hero-founder-img"
                width={56}
                height={56}
                loading="eager"
                decoding="async"
              />
              <div>
                <p className="hero-founder-name">{t.hero.founderName}</p>
                <p className="hero-founder-role">{t.hero.founderRole}<br />{t.hero.founderRole2}</p>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <HeroVisual lang={lang} />
          </div>
        </div>

        <ul className="hero-tags">
          {t.hero.tags.map((tag) => (
            <li key={tag} className="hero-tag">{tag}</li>
          ))}
        </ul>

        {/* LOGO CAROUSEL */}
        <div className="logo-carousel">
          <p className="logo-carousel-label">{t.logos.label}</p>
          <div className="logo-track-wrap">
            <div className="logo-track" aria-label={t.logos.label}>
              <LogoSet />
              <LogoSet ariaHidden />
            </div>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="section intro-section" id="about">
        <div className="container">
          <div className="intro-grid">
            <div className="intro">
              <h2 className="reveal">
                {t.intro.h2a} <em>{t.intro.h2em}</em>
              </h2>
              <div className="intro-art reveal">
                <FocusIllustration />
              </div>
            </div>
            <div className="intro-text">
              <p className="reveal" dangerouslySetInnerHTML={{ __html: t.intro.p1 }} />
              <p className="reveal">{t.intro.p2}</p>
              <p className="reveal" dangerouslySetInnerHTML={{ __html: t.intro.p3 }} />
            </div>
          </div>
        </div>
      </section>

      {/* CAPABILITIES */}
      <section className="capabilities section" id="capabilities" aria-labelledby="capabilities-heading">
        <div className="container">
          <div className="capabilities-header reveal">
            <p className="section-label">{t.capabilities.label}</p>
            <h2 id="capabilities-heading">{t.capabilities.h2a} <em>{t.capabilities.h2em}</em></h2>
            <p>{t.capabilities.intro}</p>
          </div>
          <div className="cap-stack">
            {t.capabilities.items.map((item, i) => {
              const wiring = capabilityLinks[item.key]
              const cases = wiring.cases
                .map(projectBySlug)
                .filter((p): p is NonNullable<typeof p> => Boolean(p && p.href))
              const links = [
                ...wiring.services
                  .map((key) => serviceNav.find((s) => s.key === key)!)
                  .filter((s) => isServiceAvailable(s, lang))
                  .map((s) => ({ href: serviceUrl(s.key, lang), label: s.label[lang] })),
                ...wiring.planned
                  .map((key) => plannedLink(key, lang))
                  .filter((l): l is NonNullable<typeof l> => l !== null),
              ]
              const { Art, theme } = capArt[i % capArt.length]
              return (
                <article key={item.key} className={`cap-panel${theme}`} style={css({ '--n': i })}>
                  <div className="cap-copy">
                    <div className="cap-num" aria-hidden="true"><b>{item.num}</b> / {total}</div>
                    <h3>{item.title}</h3>
                    <p className="capability-body">{item.body}</p>
                    <ul className="capability-points">
                      {item.points.map((point) => <li key={point}>{point}</li>)}
                    </ul>
                    {links.length > 0 && (
                      <div className="capability-links">
                        <p className="capability-sub">{t.capabilities.linksLabel}</p>
                        <div className="cap-link-row">
                          {links.map((l) => (
                            <Link key={l.href} href={l.href} className="capability-link">
                              {l.label} <span aria-hidden="true">→</span>
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="cap-side">
                    <div className="cap-art"><Art /></div>
                    {cases.length > 0 && (
                      <div className="capability-proof">
                        <p className="capability-sub">{t.capabilities.proofLabel}</p>
                        <div className="cap-case-row">
                          {cases.map((p) => (
                            <Link key={p.slug} href={p.href!} className="capability-case">
                              <span className="capability-case-metric">{p.metric.value}</span>
                              <span className="capability-case-text">
                                <span className="capability-case-label">{p.metric.label}</span>
                                <span className="capability-case-client">{p.client} <span aria-hidden="true">→</span></span>
                              </span>
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* PERSONAL */}
      <section className="personal section" id="about-erik">
        <div className="container">
          <div className="personal-grid">
            <div className="personal-media reveal">
              <div
                className="personal-image"
                role="img"
                aria-label={t.hero.founderName}
              />
              <svg className="personal-orbit" viewBox="0 0 200 200" fill="none" aria-hidden="true">
                <circle cx="100" cy="100" r="98" stroke="currentColor" strokeDasharray="2 8" />
                <circle cx="100" cy="2" r="5" fill="#FF8773" />
              </svg>
              <div className="personal-chip personal-chip-1">
                <span className="dot" /> {t.personal.highlight}
              </div>
              <div className="personal-chip personal-chip-2">{t.personal.role}</div>
            </div>
            <div className="personal-text">
              <p className="section-label reveal">{t.personal.label}</p>
              <h2 className="reveal">{t.personal.h2a} <em>{t.personal.h2em}</em></h2>
              <p className="personal-lead reveal">
                {t.personal.greeting} <span className="personal-name">{t.personal.name}</span>{t.personal.nameSuffix}
              </p>
              <p className="personal-body reveal">
                <strong>{t.personal.highlight}</strong> {t.personal.body}
              </p>
              <p className="personal-body reveal">{t.personal.closing}</p>
              <div className="personal-actions reveal">
                <a href="#book" className="btn btn-primary">{t.hero.cta1}</a>
                {founderLink ? (
                  <Link href={founderLink.href} className="btn btn-secondary">{founderLink.label}</Link>
                ) : (
                  <a href="#proof" className="btn btn-secondary">{t.proof.label}</a>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HOW */}
      <section className="how section" id="how">
        <div className="container">
          <p className="section-label reveal">{t.how.label}</p>
          <div className="how-steps how-timeline">
            <div className="how-rail" aria-hidden="true"><i /></div>
            {t.how.steps.map((step, i) => (
              <div key={step.num} className="step-card reveal">
                <div className="step-ghost" aria-hidden="true">{step.num}</div>
                <div className="step-node" aria-hidden="true">{stepGlyphs[i]}</div>
                <div className="step-num">{step.num}</div>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOR WHOM */}
      <section className="section forwhom">
        <div className="container">
          <p className="section-label reveal">{t.forWhom.label}</p>
          <div className="forwhom-grid">
            {t.forWhom.cards.map((card) => (
              <div key={card.title} className="forwhom-card reveal">
                <h3>{card.title}</h3>
                <ul>
                  {card.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROOF */}
      <section className="proof section" id="proof">
        <div className="container">
          <div className="proof-head">
            <div>
              <p className="section-label reveal">{t.proof.label}</p>
              <h2 className="reveal">{t.proof.h2a} <em>{t.proof.h2em}</em></h2>
            </div>
            <p className="proof-intro reveal">{t.proof.intro}</p>
          </div>
          <div className="proof-grid">
            {t.proof.stats.map((stat, i) => {
              const caseHref = projectBySlug(stat.slug)?.href
              const className = `stat-card spot reveal${stat.wide ? ' wide' : ''}${stat.teal ? ' teal' : ''}`
              const inner = (
                <>
                  <Spark kind={statSparks[i % statSparks.length]} />
                  <div className="stat-value" data-count>{stat.value}</div>
                  <div className="stat-label">{stat.label}</div>
                  <div className="stat-foot">
                    <span className="stat-company stat-company-logo">
                      <img src={stat.logo} alt={stat.company} loading="lazy" decoding="async" height={28} />
                    </span>
                    {caseHref && <span className="stat-more">{t.proof.readCase}</span>}
                  </div>
                </>
              )
              return caseHref ? (
                <Link key={i} href={caseHref} className={className}>{inner}</Link>
              ) : (
                <div key={i} className={className}>{inner}</div>
              )
            })}
          </div>
        </div>
      </section>

      {/* SPRINT */}
      <section className="sprint section">
        <div className="container">
          <p className="section-label reveal">{t.sprint.label}</p>
          <div className="sprint-box reveal">
            <SprintIllustration />
            <div className="sprint-copy">
              <div className="sprint-label">{t.sprint.tag}</div>
              <h3>{t.sprint.h3a} <em>{t.sprint.h3em}</em></h3>
              <p className="sprint-desc">{t.sprint.desc}</p>
              <div className="sprint-outputs">
                {t.sprint.outputs.map((o) => <span key={o}>{o}</span>)}
              </div>
            </div>
            <div className="sprint-price">
              <div className="price-box">
                <div className="price">{t.sprint.price}</div>
                {t.sprint.priceSek && <div className="price-sek">{t.sprint.priceSek}</div>}
                <div className="price-note">{t.sprint.priceNote}</div>
                <a href="#book" className="btn btn-primary">{t.sprint.cta}</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section className="section pricing" id="pricing">
        <div className="container">
          <div className="pricing-header reveal">
            <p className="section-label">{t.pricing.label}</p>
            <h2>{t.pricing.h2a} <em>{t.pricing.h2em}</em></h2>
            <p>{t.pricing.sub}</p>
          </div>
          <div className="pricing-grid">
            {t.pricing.plans.map((plan) => (
              <div key={plan.tier} className={`price-card spot reveal${plan.featured ? ' featured t-dark' : ''}`}>
                {plan.featured && <span className="popular-badge">{t.pricing.popular}</span>}
                <div className="price-tier">{plan.tier}</div>
                <div className="price-name">{plan.name}</div>
                <div className="price-amount">{plan.amount} <span>{plan.per}</span></div>
                {plan.sek && <div className="price-sek">{plan.sek}</div>}
                <ul className="price-features">
                  {plan.features.map((f) => <li key={f}>{f}</li>)}
                </ul>
                <a href="#book" className={`btn ${plan.featured ? 'btn-primary' : 'btn-secondary'}`}>{plan.cta}</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="features section">
        <div className="container">
          <div className="features-header reveal">
            <p className="section-label">{t.features.label}</p>
            <h2>{t.features.h2a} <em>{t.features.h2em}</em></h2>
          </div>
          <div className="feat-grid">
            {t.features.items.map((item, i) => (
              <div key={item.title} className="feat-item reveal">
                <div className="feat-icon">{featureIcons[i]}</div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EXTRAS */}
      <section className="extras section" id="extras">
        <div className="container">
          <p className="section-label reveal">{t.extras.label}</p>
          <div className="extras-grid">
            <div className="extras-card spot reveal">
              <h3>{t.extras.workshops.title}</h3>
              <p className="sub">{t.extras.workshops.sub}</p>
              <div className="extras-list">
                {t.extras.workshops.items.map((item) => <span key={item}>{item}</span>)}
              </div>
            </div>
            <div className="extras-card spot reveal">
              <h3>{t.extras.coaching.title}</h3>
              <p className="sub">{t.extras.coaching.sub}</p>
              <div className="coaching-prices">
                {t.extras.coaching.sessions.map((s) => (
                  <div key={s.label} className="coaching-row">
                    <span className="sessions">{s.label}</span>
                    <span className="cprice">{s.price}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="home-services reveal">
            <p className="home-services-label">
              {lang === 'en' ? 'Ways to work together' : 'Sätt att jobba tillsammans'}
            </p>
            <div className="home-services-links">
              {servicesFor(lang).map((s) => (
                <Link key={s.key} href={s.url[lang]} className="home-service-link">
                  <span className="home-service-name">{s.label[lang]}</span>
                  <span className="home-service-tagline">{s.tagline[lang]}</span>
                  <span className="home-service-arrow" aria-hidden="true">→</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA / BOOK */}
      <section className="cta-section" id="book">
        <div className="container">
          <h2 className="reveal">{t.cta.h2a} <em>{t.cta.h2em}</em></h2>
          <p className="reveal">{t.cta.sub}</p>
          <CalEmbed />
        </div>
      </section>

      {/* FOOTER */}
      <Footer t={t} lang={lang} />
    </>
  )
}
