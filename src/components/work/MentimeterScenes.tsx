// Coded scenes for the Mentimeter case, in the same language as the homepage
// illustrations (Illustrations.tsx): no raster assets, CSS-only motion that
// stops under prefers-reduced-motion. Styles: styles/mentimeter.css.
//
// Every scene is aria-hidden; the figure around it carries the description.
// The articles shown are examples and no figures are implied. Anything that is
// planned rather than in use is drawn dashed and labelled.

import type { CSSProperties, ReactNode } from 'react'
import type { Lang } from '@/lib/work'

const copy = {
  en: {
    weekly: 'Weekly opportunities',
    cadence: 'Weekly',
    picked: 'Anonymous Q&A',
    persona: 'Persona',
    personaSub: 'Who is reading?',
    useCase: 'Use case',
    useCaseSub: 'What do they need?',
    generateSub: 'AI drafts a post for that reader.',
    review: 'In review',
    facts: 'Facts checked',
    revised: 'Copy revised',
    publish: 'Publish',
    example: 'Example',
    query: 'How can I collect anonymous questions?',
    lecturer: 'Lecturer',
    lecturerCtx: 'Classroom Q&A',
    lecturerTitle: 'How to get more students to ask questions in class',
    lecturerOpen: '“Which part should I explain again?”',
    ceo: 'CEO',
    ceoCtx: 'All-hands meeting',
    ceoTitle: 'How to raise tough questions at your next all-hands',
    ceoOpen: '“What are we avoiding talking about?”',
    loop: ['Select a topic', 'Draft the article', 'Review and publish', 'Measure the result'],
    planned: 'Planned',
    next: 'Next step',
    nextBody: 'Use the result to pick the next topic',
  },
  sv: {
    weekly: 'Veckans möjligheter',
    cadence: 'Varje vecka',
    picked: 'Anonyma frågor',
    persona: 'Målgrupp',
    personaSub: 'Vem ska läsa?',
    useCase: 'Användningsfall',
    useCaseSub: 'Vad vill läsaren göra?',
    generateSub: 'AI skriver ett utkast för målgruppen.',
    review: 'Granskas',
    facts: 'Fakta granskade',
    revised: 'Text bearbetad',
    publish: 'Publicera',
    example: 'Exempel',
    query: 'Hur samlar jag in anonyma frågor?',
    lecturer: 'Lärare',
    lecturerCtx: 'Föreläsning',
    lecturerTitle: 'Så får du fler studenter att våga ställa frågor',
    lecturerOpen: '”Vilken del ska jag gå igenom igen?”',
    ceo: 'VD',
    ceoCtx: 'Personalmöte',
    ceoTitle: 'Så tar du upp svåra frågor på nästa personalmöte',
    ceoOpen: '”Vad undviker vi att prata om?”',
    loop: ['Välj ämne', 'Skriv utkast', 'Granska och publicera', 'Följ upp utfallet'],
    planned: 'Planerat',
    next: 'Nästa steg',
    nextBody: 'Låt utfallet styra nästa ämne',
  },
} satisfies Record<Lang, unknown>

const v = (vars: Record<string, string | number>) => vars as CSSProperties

const icons = {
  signal: 'M3 12h4l3-8 4 16 3-8h4',
  person: 'M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-8 10a8 8 0 0 1 16 0',
  target: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-4a5 5 0 1 0 0-10 5 5 0 0 0 0 10Zm0-5h.01',
  edit: 'M11 4H5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2v-6M9 15l3.5-.8L21 5.7 18.3 3 9.8 11.5Z',
  bars: 'M5 20v-7m7 7V4m7 16v-10',
  search: 'M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13Zm5-1.5L20 20',
  check: 'M5 12.5 10 17.5 19 7',
}

const Icon = ({ d }: { d: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
)

const Spark = () => (
  <svg className="mt-spark" viewBox="-20 -20 40 40">
    <path d="M0-17C1.8-6 6-1.8 17 0 6 1.8 1.8 6 0 17-1.8 6-6 1.8-17 0-6-1.8-1.8-6 0-17Z" fill="#FF8773" />
  </svg>
)

const Core = () => (
  <span className="mt-core">
    <span className="hv-core-halo" />
    <Spark />
  </span>
)

// A resting wire with a signal travelling along it
const Wire = ({ d, n = 0, warm, planned }: { d: string; n?: number; warm?: boolean; planned?: boolean }) => (
  <g>
    <path d={d} stroke="currentColor" strokeOpacity={planned ? 0.45 : 0.22} strokeWidth="1.5" strokeDasharray={planned ? '3 7' : undefined} strokeLinecap="round" />
    {!planned && (
      <path className="ill-wire" style={v({ '--n': n })} d={d} pathLength={100} stroke={warm ? '#FF8773' : 'var(--mt-signal)'} strokeWidth="2.5" strokeLinecap="round" strokeDasharray="10 90" />
    )}
  </g>
)

const Skeleton = ({ widths }: { widths: number[] }) => (
  <span className="mt-lines">
    {widths.map((w, i) => (
      <i key={i} style={v({ '--w': `${w}%`, '--n': i })} />
    ))}
  </span>
)

const Window = ({ name, status, children, className }: { name: string; status: string; children: ReactNode; className: string }) => (
  <div className={`mt-window ${className}`}>
    <div className="hv-card-head">
      <span className="hv-dots"><i /><i /><i /></span>
      <span className="hv-mono">{name}</span>
      <span className="hv-status"><i />{status}</span>
    </div>
    {children}
  </div>
)

// The week's topics: one picked, the rest left unnamed
const Topics = ({ picked }: { picked: string }) => (
  <ul className="mt-topics">
    <li style={v({ '--w': '62%' })}><i /></li>
    <li className="is-picked"><b>{picked}</b><span className="hv-tick"><Icon d={icons.check} /></span></li>
    <li style={v({ '--w': '46%' })}><i /></li>
  </ul>
)

// ── HERO: a signal is picked up, drafted and lands in the CMS ────────────────
const blips: [number, number][] = [[452, 128], [516, 232], [392, 92], [96, 392], [150, 468]]

export function GrowthshipHero({ lang }: { lang: Lang }) {
  const c = copy[lang]
  return (
    <div className="mt-visual" aria-hidden="true">
      <div className="mt-hv">
        <span className="mt-sweep" />
        <svg className="mt-fill" viewBox="0 0 600 600" fill="none">
          {[105, 185, 265].map((r, i) => (
            <circle key={r} cx="300" cy="300" r={r} stroke="rgba(255,255,255,0.14)" strokeDasharray={i === 1 ? '2 7' : undefined} />
          ))}
          <path d="M300 35V565M35 300H565" stroke="rgba(255,255,255,0.06)" />
          <Wire d="M222 148 C 300 148, 300 190, 300 240" warm />
          <Wire d="M300 360 C 300 420, 330 420, 392 420" n={2} />
          {blips.map(([x, y], i) => (
            <g key={x}>
              <circle className="ill-ping" style={v({ '--n': i })} cx={x} cy={y} r="11" fill="#A5DBC2" fillOpacity="0.25" />
              <circle cx={x} cy={y} r="4" fill="#A5DBC2" />
            </g>
          ))}
        </svg>
        <Core />
        <span className="hv-chip mt-chip">Generate</span>
        <Window name="signals" status={c.cadence} className="hv-card mt-hv-signals">
          <Topics picked={c.picked} />
        </Window>
        <Window name="content-studio" status={c.review} className="hv-card mt-hv-studio">
          <p className="mt-title">{c.lecturerTitle}</p>
          <Skeleton widths={[100, 92, 64]} />
          <span className="mt-foot">
            <span className="mt-ok"><Icon d={icons.check} />{c.facts}</span>
            <span className="mt-publish">{c.publish}</span>
          </span>
        </Window>
      </div>
    </div>
  )
}

// ── SYSTEM: the brief → Generate → Content Studio ────────────────────────────
export function SystemScene({ lang }: { lang: Lang }) {
  const c = copy[lang]
  const inputs = [
    { icon: icons.signal, name: 'Signals', sub: c.weekly, warm: true },
    { icon: icons.person, name: c.persona, sub: c.personaSub },
    { icon: icons.target, name: c.useCase, sub: c.useCaseSub },
  ]
  return (
    <div className="mt-scene mt-system t-dark" aria-hidden="true">
      <div className="mt-stage">
        <svg className="mt-fill mt-wires" viewBox="0 0 1160 520" fill="none">
          <Wire d="M356 110 C 450 110, 430 250, 506 250" warm />
          <Wire d="M356 260 C 430 260, 440 250, 506 250" n={1} />
          <Wire d="M356 410 C 450 410, 430 250, 506 250" n={2} />
          <Wire d="M654 250 H 752" n={3} warm />
        </svg>
        <div className="mt-inputs">
          {inputs.map((x) => (
            <div key={x.name} className={`mt-input${x.warm ? ' is-warm' : ''}`}>
              <span className="mt-icon"><Icon d={x.icon} /></span>
              <span><b>{x.name}</b><small>{x.sub}</small></span>
            </div>
          ))}
        </div>
        <span className="mt-drop" />
        <div className="mt-generate">
          <Core />
          <b>Generate</b>
          <small>{c.generateSub}</small>
        </div>
        <span className="mt-drop" />
        <Window name="content-studio" status={c.review} className="mt-studio">
          <span className="mt-tags"><span>{c.lecturer}</span><span>{c.lecturerCtx}</span></span>
          <p className="mt-title">{c.lecturerTitle}</p>
          <Skeleton widths={[100, 94, 58]} />
          <span className="mt-mark"><i /></span>
          <Skeleton widths={[96, 72]} />
          <span className="mt-foot">
            <span className="mt-ok"><Icon d={icons.check} />{c.facts}</span>
            <span className="mt-ok"><Icon d={icons.check} />{c.revised}</span>
            <span className="mt-publish">{c.publish}</span>
          </span>
        </Window>
      </div>
    </div>
  )
}

// ── EXAMPLE: one query, two rooms, two articles ──────────────────────────────
// A lecture hall seen from the back: one hand goes up.
const LectureHall = () => (
  <svg viewBox="0 0 400 150" fill="none">
    <rect x="130" y="14" width="140" height="40" rx="8" fill="currentColor" fillOpacity="0.07" stroke="currentColor" strokeOpacity="0.2" />
    <path d="M146 28h62M146 40h38" stroke="currentColor" strokeOpacity="0.3" strokeWidth="3" strokeLinecap="round" />
    {[[78, 7, 0.16], [104, 9, 0.24], [132, 11, 0.34]].map(([y, count, o], row) =>
      Array.from({ length: count }, (_, i) => {
        const x = 200 + (i - (count - 1) / 2) * 33
        const asks = row === 1 && i === 6
        return (
          <g key={`${row}-${i}`} fill={asks ? '#FF8773' : 'currentColor'} fillOpacity={asks ? 1 : o}>
            <circle cx={x} cy={y} r="6.5" />
            <path d={`M${x - 11} ${y + 19}a11 10 0 0 1 22 0Z`} />
          </g>
        )
      }),
    )}
    <path d="M273 119 281 88" stroke="#FF8773" strokeWidth="5" strokeLinecap="round" />
    <circle className="ill-ping" cx="282" cy="84" r="14" fill="#FF8773" fillOpacity="0.22" />
    <circle cx="282" cy="84" r="5" fill="#FF8773" />
  </svg>
)

// An all-hands: anonymous questions rise from the room to the stage.
const AllHands = () => (
  <svg viewBox="0 0 400 150" fill="none">
    <path d="M40 146a160 118 0 0 1 320 0M84 146a116 84 0 0 1 232 0M128 146a72 50 0 0 1 144 0" stroke="currentColor" strokeOpacity="0.16" strokeWidth="1.5" strokeDasharray="2 7" strokeLinecap="round" />
    {[[160, 118, 11], [116, 84, 8], [72, 50, 5]].map(([rx, ry, count], ring) =>
      Array.from({ length: count }, (_, i) => {
        const a = Math.PI * ((i + 0.5) / count)
        return <circle key={`${ring}-${i}`} cx={(200 - rx * Math.cos(a)).toFixed(1)} cy={(146 - ry * Math.sin(a)).toFixed(1)} r="6" fill="currentColor" fillOpacity={0.18 + ring * 0.1} />
      }),
    )}
    <circle cx="200" cy="132" r="9" fill="#195B5A" />
    <path d="M184 150a16 13 0 0 1 32 0Z" fill="#195B5A" />
    {[[76, 30, 0], [304, 22, 1], [346, 76, 2]].map(([x, y, n]) => (
      <g key={x} className="ill-node" style={v({ '--n': n })}>
        <path d={`M${x - 20} ${y - 14}h40a7 7 0 0 1 7 7v14a7 7 0 0 1-7 7h-26l-9 8v-8h-5a7 7 0 0 1-7-7v-14a7 7 0 0 1 7-7Z`} fill={n === 1 ? '#FF8773' : '#fff'} stroke={n === 1 ? '#FF8773' : 'currentColor'} strokeOpacity={n === 1 ? 1 : 0.22} />
        <path d={`M${x - 12} ${y}h24`} stroke={n === 1 ? '#06100F' : 'currentColor'} strokeOpacity={n === 1 ? 0.8 : 0.4} strokeWidth="3" strokeLinecap="round" strokeDasharray="1 7" />
      </g>
    ))}
  </svg>
)

export function ExampleScene({ lang }: { lang: Lang }) {
  const c = copy[lang]
  const articles = [
    { art: <LectureHall />, who: c.lecturer, ctx: c.lecturerCtx, title: c.lecturerTitle, open: c.lecturerOpen },
    { art: <AllHands />, who: c.ceo, ctx: c.ceoCtx, title: c.ceoTitle, open: c.ceoOpen },
  ]
  return (
    <div className="mt-scene mt-example" aria-hidden="true">
      <span className="mt-flag">{c.example}</span>
      <div className="mt-search">
        <Icon d={icons.search} />
        <span>{c.query}</span>
        <i />
      </div>
      <svg className="mt-split" viewBox="0 0 1000 90" fill="none">
        <Wire d="M500 0 C 500 60, 245 30, 245 90" warm />
        <Wire d="M500 0 C 500 60, 755 30, 755 90" n={2} />
      </svg>
      <div className="mt-articles">
        {articles.map((a) => (
          <div key={a.who} className="mt-article">
            <div className="mt-art">{a.art}</div>
            <span className="mt-tags"><span>{a.who}</span><span>{a.ctx}</span></span>
            <p className="mt-title">{a.title}</p>
            <p className="mt-open">{a.open}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

// ── INSIGHTS: the loop, with the planned part still dashed ───────────────────
export function InsightsScene({ lang }: { lang: Lang }) {
  const c = copy[lang]
  const nodes = [
    { name: 'Signals', icon: icons.signal },
    { name: 'Generate', icon: null },
    { name: 'Content Studio', icon: icons.edit },
    { name: 'Insights', icon: icons.bars },
  ]
  return (
    <div className="mt-scene mt-loop" aria-hidden="true"><div className="mt-loop-in">
      <svg className="mt-fill" viewBox="0 0 560 560" fill="none">
        <Wire d="M230 125 H 330" />
        <Wire d="M425 216 V 344" n={1} />
        <Wire d="M330 435 H 230" planned />
        <Wire d="M135 344 V 216" planned />
        <path className="mt-arrow" d="m128 227 7-9 7 9" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      {nodes.map((n, i) => (
        <div key={n.name} className={`mt-node mt-node-${i + 1}${i === 3 ? ' is-planned' : ''}`}>
          <span className="mt-icon">{n.icon ? <Icon d={n.icon} /> : <Spark />}</span>
          <b>{n.name}</b>
          <small>{c.loop[i]}</small>
          {i === 3 && <span className="mt-flag">{c.planned}</span>}
        </div>
      ))}
      <p className="mt-next"><span>{c.next}</span>{c.nextBody}</p>
    </div></div>
  )
}
