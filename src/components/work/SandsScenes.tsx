// Coded scenes for the Sands Entreprenad case, in the visual language of the
// Mentimeter case (MentimeterScenes.tsx): dark glass is the system, paper is
// what the homeowner sees, salmon is a person making a choice. The hero shows
// Sands' real site; everything else is drawn in code. Styles: styles/sands.css,
// on top of the shared parts in styles/mentimeter.css.
//
// Every scene is aria-hidden; the figure around it carries the description.
// Figures shown are the ones stated in the case copy (sands.ts). Where a scene
// needs an example value (a roof area), it is flagged as an example, and the
// price range is drawn without numbers.

import type { CSSProperties } from 'react'
import type { Lang } from '@/lib/work'

const copy = {
  en: {
    flowName: 'lead-flow',
    live: 'Live',
    request: 'New enquiry',
    need: 'Need',
    needValue: 'Replace the roof',
    reply: 'Reply',
    replyValue: 'Within 24 h',
    sent: 'Sent straight to Sands',
    chip: '5 → 30 leads / month',
    map: {
      cols: [
        { name: 'Traffic', items: ['Organic search', 'Google Ads', 'Business Profile', 'AI answers', 'ChatGPT'] },
        { name: 'Pages', items: ['Service', 'Town', 'Price', 'Landing page', 'Project'] },
        { name: 'Question flow', items: ['What do you need help with?'] },
        { name: 'Lead flow', items: ['Email to Sands', 'Log: channel, page, keyword', 'Confirmation to the customer'] },
      ],
      loop: 'Measurement feeds back into the ads and the site',
    },
    screens: [
      { q: 'What do you need help with?', opts: ['Replace the roof', 'Leak or damage', 'Other roof work'] },
      { q: 'What roof do you have today?', opts: ['Tiles', 'Concrete', 'Metal', 'Felt'] },
    ],
    contact: 'Your details',
    fields: ['Name', 'Phone', 'Email'],
    send: 'Send',
    tap: 'One tap',
    last: 'Last step',
    price: {
      name: 'price-guide',
      material: 'Material',
      materials: ['Tiles', 'Concrete', 'Metal', 'Felt'],
      area: 'Roof area',
      areaValue: '140 m²',
      example: 'Example',
      range: 'Price range after ROT deduction',
      noDetails: 'No name or phone needed',
      cta: 'Book a free roof inspection',
      fixed: 'Gives a fixed price',
    },
    proof: {
      rating: '4.8 out of 5',
      ratingSub: 'from 109 reviews',
      google: '5.0 on Google',
      sources: ['BraByggare', 'Offerta', 'Servicefinder', 'Google'],
      hero: 'Your roofer in Stockholm',
      map: 'projects',
      roofs: '50+ roofs',
      filters: ['Tiles', 'Concrete', 'Metal'],
    },
    lanes: [
      { name: 'Change to the site', parts: ['Design', 'Code', 'Copy'], gates: ['Automated checks', 'Preview', 'My approval', 'Production'] },
      { name: 'Change in the ad account', parts: ['Budget', 'Keywords', 'Ads'], gates: ['Proposal with evidence', 'My approval', 'Change log', 'Live'] },
    ],
    perMonth: 'leads per month',
    before: 'Before',
    now: 'Now',
    stats: [
      { value: '3x', unit: '', label: 'organic traffic' },
      { value: '98', unit: '/ 100', label: 'in Lighthouse on mobile' },
      { value: '29', unit: '%', label: 'of clicks from Google come through AI answers' },
      { value: '4.8', unit: '/ 5', label: 'from 109 reviews, now on the first screen' },
      { value: 'ChatGPT', unit: '', label: 'a new lead channel: 3 enquiries from 26 visits' },
    ],
    no: 'No',
    crossed: ['Hours', 'Retainer', 'Paid per lead'],
    chosen: 'Paid per deal',
    chosenSub: 'Greow gets paid when Sands makes a deal, and only then.',
    status: { done: 'Done', live: 'In use', building: 'Being built', planned: 'Planned', test: 'Planned test' },
    phases: [
      ['New site with a design system', 'More than 120 pages', 'done'],
      ['Question flow, price guide and lead flow', 'Every way in ends in the same flow', 'live'],
      ['Google Ads via Cogny', 'In fixed sessions', 'live'],
      ['Reviews, Business Profile and project hub', 'The proof on the first screen', 'live'],
      ['Deeper roof type and town pages', 'For search and AI answers', 'building'],
      ['Deals from the lead log back to Google Ads', 'Bid on jobs, not clicks', 'planned'],
      ['Lead back office', 'Pipeline, calendar and follow-ups', 'planned'],
      ['Ads in ChatGPT', 'Where the questions are asked', 'test'],
    ],
  },
  sv: {
    flowName: 'leadflöde',
    live: 'Live',
    request: 'Ny förfrågan',
    need: 'Behov',
    needValue: 'Byta tak',
    reply: 'Svar',
    replyValue: 'Inom 24 h',
    sent: 'Skickad direkt till Sands',
    chip: '5 → 30 leads / mån',
    map: {
      cols: [
        { name: 'Trafik', items: ['Organisk sökning', 'Google Ads', 'Företagsprofilen', 'AI-svar', 'ChatGPT'] },
        { name: 'Sidor', items: ['Tjänst', 'Ort', 'Pris', 'Landningssida', 'Projekt'] },
        { name: 'Frågeflödet', items: ['Vad behöver du hjälp med?'] },
        { name: 'Leadflödet', items: ['Mejl till Sands', 'Logg: kanal, sida, sökord', 'Bekräftelse till kunden'] },
      ],
      loop: 'Mätningen går tillbaka till annonserna och sajten',
    },
    screens: [
      { q: 'Vad behöver du hjälp med?', opts: ['Byta tak', 'Läckage eller skada', 'Annat takarbete'] },
      { q: 'Vilket tak har du idag?', opts: ['Tegel', 'Betong', 'Plåt', 'Papp'] },
    ],
    contact: 'Dina kontaktuppgifter',
    fields: ['Namn', 'Telefon', 'E-post'],
    send: 'Skicka',
    tap: 'Ett tryck',
    last: 'Sista steget',
    price: {
      name: 'prisguide',
      material: 'Material',
      materials: ['Tegel', 'Betong', 'Plåt', 'Papp'],
      area: 'Takyta',
      areaValue: '140 m²',
      example: 'Exempel',
      range: 'Prisspann efter ROT-avdrag',
      noDetails: 'Inget namn eller telefon behövs',
      cta: 'Boka kostnadsfri takkontroll',
      fixed: 'Ger ett fast pris',
    },
    proof: {
      rating: '4,8 av 5',
      ratingSub: 'från 109 omdömen',
      google: '5,0 på Google',
      sources: ['BraByggare', 'Offerta', 'Servicefinder', 'Google'],
      hero: 'Din takläggare i Stockholm',
      map: 'projekt',
      roofs: '50+ tak',
      filters: ['Tegel', 'Betong', 'Plåt'],
    },
    lanes: [
      { name: 'Ändring på sajten', parts: ['Design', 'Kod', 'Text'], gates: ['Automatiska kontroller', 'Förhandsvisning', 'Mitt godkännande', 'Produktion'] },
      { name: 'Ändring i annonskontot', parts: ['Budget', 'Sökord', 'Annonser'], gates: ['Förslag med underlag', 'Mitt godkännande', 'Ändringslogg', 'Live'] },
    ],
    perMonth: 'leads per månad',
    before: 'Före',
    now: 'Nu',
    stats: [
      { value: '3x', unit: '', label: 'organisk trafik' },
      { value: '98', unit: '/ 100', label: 'i Lighthouse på mobil' },
      { value: '29', unit: '%', label: 'av klicken från Google kommer via AI\u2011svar' },
      { value: '4,8', unit: '/ 5', label: 'från 109 omdömen, nu i första skärmen' },
      { value: 'ChatGPT', unit: '', label: 'ny leadkanal: 3 förfrågningar på 26 besök' },
    ],
    no: 'Nej',
    crossed: ['Timmar', 'Retainer', 'Betalt per lead'],
    chosen: 'Betalt per affär',
    chosenSub: 'Greow får betalt när Sands gör affär, och bara då.',
    status: { done: 'Klart', live: 'I bruk', building: 'Byggs nu', planned: 'Planerat', test: 'Planerat test' },
    phases: [
      ['Ny sajt med designsystem', 'Över 120 sidor', 'done'],
      ['Frågeflöde, prisguide och leadflöde', 'Varje väg in slutar i samma flöde', 'live'],
      ['Google Ads via Cogny', 'På fasta pass', 'live'],
      ['Omdömen, företagsprofil och projekthubb', 'Bevisen i första skärmen', 'live'],
      ['Fördjupade taktyps- och ortssidor', 'För sök och AI-svar', 'building'],
      ['Affärer från leadloggen tillbaka till Google Ads', 'Budgivning mot jobb, inte klick', 'planned'],
      ['Backoffice för leads', 'Pipeline, kalender och utskick', 'planned'],
      ['Annonser i ChatGPT', 'Där frågorna ställs', 'test'],
    ],
  },
}

const v = (vars: Record<string, string | number>) => vars as CSSProperties

const Check = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12.5 10 17.5 19 7" />
  </svg>
)

const Arrow = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
)

const Star = () => (
  <svg viewBox="0 0 24 24"><path d="m12 2.8 2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3-4.6-4.4 6.3-.9Z" fill="currentColor" /></svg>
)

const Head = ({ name, status }: { name: string; status?: string }) => (
  <span className="mt-head">
    <span className="hv-dots"><i /><i /><i /></span>
    <span className="mt-mono">{name}</span>
    {status && <span className="mt-status"><i />{status}</span>}
  </span>
)

// ── HERO: Sands' site, and an enquiry leaving it for Sands' inbox ────────────
export function SandsHero({ lang }: { lang: Lang }) {
  const c = copy[lang]
  return (
    <div className="mt-visual sd-visual" aria-hidden="true">
      <div className="sd-hv">
        <div className="sd-browser">
          <span className="sd-bar">
            <span className="hv-dots"><i /><i /><i /></span>
            <span className="sd-url">sandsab.se</span>
          </span>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/sands/sands-site.webp" alt="" width={1440} height={900} loading="eager" />
        </div>
        <div className="mt-card sd-request">
          <Head name={c.flowName} status={c.live} />
          <span className="sd-request-title">{c.request}</span>
          <dl className="mt-brief">
            <div><dt>{c.need}</dt><dd>{c.needValue}</dd></div>
            <div><dt>{c.reply}</dt><dd>{c.replyValue}</dd></div>
          </dl>
          <span className="sd-sent"><span className="hv-tick"><Check /></span>{c.sent}</span>
        </div>
        <span className="mt-chip sd-chip">{c.chip}</span>
      </div>
    </div>
  )
}

// ── MAP: every way in ends in the same flow, and measurement comes back ──────
export function MapScene({ lang }: { lang: Lang }) {
  const c = copy[lang].map
  return (
    <div className="mt-scene sd-map t-dark" aria-hidden="true">
      <div className="sd-map-in">
        <ol className="sd-map-cols">
          {c.cols.map((col, i) => (
            <li key={col.name} className={`sd-col sd-col-${i + 1}`}>
              <span className="mt-step-n">{`0${i + 1}`}</span>
              <b>{col.name}</b>
              <ul>
                {col.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </li>
          ))}
        </ol>
        <span className="sd-loop"><span className="mt-step-n">05</span>{c.loop}</span>
      </div>
    </div>
  )
}

// ── FLOW: one question at a time on a phone, contact details last ────────────
export function FlowScene({ lang }: { lang: Lang }) {
  const c = copy[lang]
  return (
    <div className="mt-scene sd-flow" aria-hidden="true">
      <div className="sd-flow-in">
        {c.screens.map((s, i) => (
          <div key={s.q} className="sd-phone">
            <span className="sd-progress">{[0, 1, 2].map((d) => <i key={d} className={d <= i ? 'is-on' : undefined} />)}</span>
            <b className="sd-q">{s.q}</b>
            <ul className="sd-opts">
              {s.opts.map((o, j) => (
                <li key={o} className={j === 0 ? 'is-picked' : undefined}>
                  {o}
                  <span className="sd-radio">{j === 0 && <Check />}</span>
                </li>
              ))}
            </ul>
            <span className="mt-role">{c.tap}</span>
          </div>
        ))}
        <div className="sd-phone is-contact">
          <span className="sd-progress"><i className="is-on" /><i className="is-on" /><i className="is-on" /></span>
          <b className="sd-q">{c.contact}</b>
          <ul className="sd-fields">
            {c.fields.map((f) => <li key={f}><span className="mt-mono">{f}</span><i /></li>)}
          </ul>
          <span className="sd-send">{c.send}<Arrow /></span>
          <span className="mt-role">{c.last}</span>
        </div>
      </div>
    </div>
  )
}

// ── PRICE: a range on screen before any details, then the offer ──────────────
export function PriceScene({ lang }: { lang: Lang }) {
  const c = copy[lang].price
  return (
    <div className="mt-scene sd-price" aria-hidden="true">
      <div className="sd-price-in">
        <div className="mt-sheet t-light sd-guide">
          <Head name={c.name} />
          <div className="sd-field">
            <span className="mt-mono">{c.material}</span>
            <span className="sd-chips">
              {c.materials.map((m, i) => <span key={m} className={i === 0 ? 'is-picked' : undefined}>{m}</span>)}
            </span>
          </div>
          <div className="sd-field">
            <span className="mt-mono">{c.area} <span className="mt-flag">{c.example}</span></span>
            <span className="sd-slider"><i /><b>{c.areaValue}</b></span>
          </div>
          <div className="sd-range">
            <span className="mt-mono">{c.range}</span>
            <span className="sd-range-bar"><i /></span>
            <span className="sd-range-ends"><i /><i /></span>
          </div>
          <span className="mt-ok"><Check />{c.noDetails}</span>
        </div>
        <div className="sd-offer">
          <span className="sd-offer-btn">{c.cta}<Arrow /></span>
          <small>{c.fixed}</small>
        </div>
      </div>
    </div>
  )
}

// ── PROOF: ratings in the hero, next to the project map ──────────────────────
const pins: [number, number][] = [[22, 30], [34, 52], [41, 24], [48, 61], [55, 38], [62, 70], [66, 22], [72, 48], [80, 33], [28, 74], [58, 82], [86, 62], [45, 44]]

export function ProofScene({ lang }: { lang: Lang }) {
  const c = copy[lang].proof
  return (
    <div className="mt-scene sd-proof t-dark" aria-hidden="true">
      <div className="sd-proof-in">
        <div className="mt-card sd-heroshot">
          <span className="sd-shot-title">{c.hero}</span>
          <span className="sd-rating">
            <span className="sd-stars">{[0, 1, 2, 3, 4].map((s) => <Star key={s} />)}</span>
            <b>{c.rating}</b>
            <small>{c.ratingSub}</small>
          </span>
          <span className="sd-sources">{c.sources.map((s) => <span key={s}>{s}</span>)}</span>
          <span className="sd-google"><span className="hv-tick"><Check /></span>{c.google}</span>
        </div>
        <div className="mt-card sd-mapcard">
          <Head name={c.map} status={c.roofs} />
          <span className="sd-chips is-dark">{c.filters.map((f, i) => <span key={f} className={i === 0 ? 'is-picked' : undefined}>{f}</span>)}</span>
          <span className="sd-pins">
            <svg className="mt-fill" viewBox="0 0 100 100" preserveAspectRatio="none" fill="none">
              <path d="M0 64 C 18 58, 26 70, 40 66 S 62 52, 74 58 S 92 70, 100 64 V 100 H 0 Z" fill="#A5DBC2" fillOpacity="0.08" />
              <path d="M8 0 V100 M30 0 V100 M52 0 V100 M74 0 V100 M96 0 V100 M0 18 H100 M0 42 H100 M0 66 H100 M0 90 H100" stroke="#fff" strokeOpacity="0.05" strokeWidth="0.4" />
            </svg>
            {pins.map(([x, y], i) => (
              <i key={i} className={i === 4 ? 'is-picked' : undefined} style={v({ left: `${x}%`, top: `${y}%`, '--n': i })} />
            ))}
          </span>
        </div>
      </div>
    </div>
  )
}

// ── REVIEW: the agents propose, a person approves, on both tracks ────────────
export function ReviewScene({ lang }: { lang: Lang }) {
  const c = copy[lang]
  const marks = [['', '', 'is-human', 'is-live'], ['', 'is-human', '', 'is-live']]
  return (
    <div className="mt-scene mt-review" aria-hidden="true"><div className="mt-review-in">
      {c.lanes.map((lane, i) => (
        <div key={lane.name} className={`mt-lane ${i ? 't-dark' : 't-light'}`}>
          <div className="mt-lane-head">
            <b>{lane.name}</b>
            <span className="mt-tags">{lane.parts.map((part) => <span key={part}>{part}</span>)}</span>
          </div>
          <ol className="mt-gates">
            {lane.gates.map((gate, g) => <li key={gate} className={marks[i][g]}>{gate}</li>)}
          </ol>
        </div>
      ))}
    </div></div>
  )
}

// ── RESULTS: before and after, then the figures behind it ────────────────────
export function ResultsScene({ lang }: { lang: Lang }) {
  const c = copy[lang]
  return (
    <div className="mt-scene sd-results t-dark" aria-hidden="true">
      <div className="sd-results-in">
        <div className="sd-ba">
          <div className="sd-before">
            <b className="sd-big">5</b>
            <span className="mt-mono">{c.before}</span>
            <small>{c.perMonth}</small>
          </div>
          <span className="sd-arrow"><Arrow /></span>
          <div className="sd-after">
            <b className="sd-big">30</b>
            <span className="mt-mono">{c.now}</span>
            <small>{c.perMonth}</small>
          </div>
        </div>
        <ul className="sd-stats">
          {c.stats.map((s, i) => (
            <li key={s.label} className={i === 4 ? 'is-new' : undefined}>
              <b>{s.value}{s.unit && <span>{s.unit}</span>}</b>
              <small>{s.label}</small>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

// ── MODEL: three ways to bill crossed out, one chosen ────────────────────────
export function ModelScene({ lang }: { lang: Lang }) {
  const c = copy[lang]
  return (
    <div className="mt-scene sd-model t-light" aria-hidden="true">
      <div className="sd-model-in">
        <ul className="sd-crossed">
          {c.crossed.map((name) => (
            <li key={name}>
              <s>{name}</s>
              <span className="mt-role">{c.no}</span>
            </li>
          ))}
        </ul>
        <div className="mt-card sd-chosen">
          <span>
            <b>{c.chosen}</b>
            <small>{c.chosenSub}</small>
          </span>
          <span className="sd-tick"><Check /></span>
        </div>
      </div>
    </div>
  )
}

// ── ROADMAP: what is done, what runs, what is being built, what is planned ───
export function RoadmapScene({ lang }: { lang: Lang }) {
  const c = copy[lang]
  return (
    <div className="mt-scene mt-road t-dark" aria-hidden="true">
      <ol className="mt-phases">
        {c.phases.map(([name, sub, state], i) => (
          <li key={name} className={`is-${state === 'test' ? 'planned' : state}`}>
            <span className="mt-step-n">{`0${i + 1}`}</span>
            <span className="mt-phase"><b>{name}</b><small>{sub}</small></span>
            <span className="mt-role">{c.status[state as keyof typeof c.status]}</span>
          </li>
        ))}
      </ol>
    </div>
  )
}
