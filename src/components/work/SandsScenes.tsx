// Coded scenes for the Sands Entreprenad case, in the visual language of the
// Mentimeter case (MentimeterScenes.tsx): dark glass is the system, paper is
// the client's world, salmon is the choice that matters. The hero shows Sands'
// real site; everything else is drawn in code. Styles: styles/sands.css.
//
// Every scene is aria-hidden; the figure around it carries the description.
// All figures are the ones stated in the case copy (sands.ts).

import type { CSSProperties } from 'react'
import type { Lang } from '@/lib/work'

const copy = {
  en: {
    flow: 'lead-flow',
    live: 'Live',
    request: 'New enquiry',
    need: 'Need',
    needValue: 'Replace the roof',
    reply: 'Reply',
    replyValue: 'Within 24 h',
    sent: 'Sent straight to Sands',
    chip: '5 → 30 leads / month',
    perMonth: 'leads per month',
    before: 'Before',
    now: 'Now',
    stats: [
      { value: '3x', unit: '', label: 'organic traffic' },
      { value: '98', unit: '/ 100', label: 'in Lighthouse on mobile' },
      { value: 'ChatGPT', unit: '', label: 'is a new lead channel: 3 enquiries from 26 visits this autumn' },
      { value: '29', unit: '%', label: 'of clicks from Google come through AI answers' },
    ],
    no: 'No',
    crossed: ['Hours', 'Retainer', 'Paid per lead'],
    chosen: 'Paid per deal',
    chosenSub: 'Fully outcome-based. If Sands makes no deal, we get nothing.',
  },
  sv: {
    flow: 'leadflöde',
    live: 'Live',
    request: 'Ny förfrågan',
    need: 'Behov',
    needValue: 'Byta tak',
    reply: 'Svar',
    replyValue: 'Inom 24 h',
    sent: 'Skickad direkt till Sands',
    chip: '5 → 30 leads / mån',
    perMonth: 'leads per månad',
    before: 'Före',
    now: 'Nu',
    stats: [
      { value: '3x', unit: '', label: 'organisk trafik' },
      { value: '98', unit: '/ 100', label: 'i Lighthouse på mobil' },
      { value: 'ChatGPT', unit: '', label: 'är en ny leadkanal: 3 förfrågningar på 26 besök i höst' },
      { value: '29', unit: '%', label: 'av klicken från Google kommer via AI‑svar' },
    ],
    no: 'Nej',
    crossed: ['Timmar', 'Retainer', 'Betalt per lead'],
    chosen: 'Betalt per affär',
    chosenSub: 'Helt utfallsbaserat. Gör Sands ingen affär får vi inget.',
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
          <span className="mt-head">
            <span className="hv-dots"><i /><i /><i /></span>
            <span className="mt-mono">{c.flow}</span>
            <span className="mt-status"><i />{c.live}</span>
          </span>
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

// ── RESULTS: before and after, then four figures ─────────────────────────────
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
            <li key={s.label} className={i === 2 ? 'is-new' : undefined} style={v({ '--k': i })}>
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
          {c.crossed.map((name, i) => (
            <li key={name} style={v({ '--k': i })}>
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
