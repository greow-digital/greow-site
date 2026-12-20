// Coded scenes for the Mentimeter case, in the same language as the homepage
// illustrations (Illustrations.tsx): no raster assets, CSS-only motion that
// rests in a complete state under prefers-reduced-motion. Styles: styles/mentimeter.css.
//
// The map and the opportunity card show the whole system. After them, one
// example runs through the scenes: a topic is picked in Signals, the
// team writes the brief, Generate drafts, an editor finishes the article on
// paper. The dark cards are the system; the light sheet is the article.
//
// Every scene is aria-hidden; the figure around it carries the description.
// The articles shown are examples and no figures are implied. Anything that is
// planned rather than in use is drawn dashed and labelled.

import type { CSSProperties } from 'react'
import type { Lang } from '@/lib/work'

const copy = {
  en: {
    cadence: 'Weekly',
    picked: 'Anonymous Q&A',
    brief: 'Brief',
    audience: 'Audience',
    useCase: 'Use case',
    team: 'Team',
    ai: 'AI draft',
    editor: 'Editor',
    signalsSub: 'Flags this week’s content opportunities.',
    briefSub: 'The team picks one and defines the reader.',
    generateSub: 'Drafts a post for that reader.',
    studioSub: 'An editor reviews and decides what goes live.',
    draft: 'Draft',
    review: 'In review',
    facts: 'Facts checked',
    revised: 'Copy revised',
    publish: 'Publish',
    example: 'Example',
    query: 'How can I collect anonymous questions?',
    opens: 'Opens with',
    lecturer: 'Lecturer',
    lecturerCtx: 'Classroom Q&A',
    lecturerTitle: 'How to get more students to ask questions in class',
    lecturerOpen: '“Which part should I explain again?”',
    ceo: 'CEO',
    ceoCtx: 'All-hands meeting',
    ceoTitle: 'How to raise tough questions at your next all-hands',
    ceoOpen: '“What are we avoiding talking about?”',
    loop: ['Select a topic', 'Draft the article', 'Review and publish', 'Measure the result'],
    inUse: 'In use',
    planned: 'Planned',
    next: 'Next step',
    nextBody: 'Use the result to pick the next topic',
    wayEdit: 'Open, edit and preview.',
    wayBrief: 'Give a brief, get a draft.',
    wayAsk: 'Ask an agent to make the change.',
    ask: 'Find every article that mentions our old pricing and prepare updates.',
    askReply: 'Updates ready for review',
    layer: 'One content layer',
    layerParts: ['Content model', 'Components', 'Assets', 'Checks'],
    editorOk: 'Editor approves',
    building: 'Being built',
    lanes: [
      { name: 'Content change', parts: ['Copy', 'Metadata', 'Images', 'Approved components'], gates: ['Automated checks', 'Editor approves', 'Auto-merge and deploy', 'Live'] },
      { name: 'Code change', parts: ['New components', 'Logic', 'Infrastructure'], gates: ['Automated checks', 'Engineering review', 'Deploy', 'Live'] },
    ],
    designed: 'Designed',
    map: {
      brain: 'One brain',
      loop: 'Measurement and learning feed back into knowledge',
      opp: 'Opportunity',
      meters: ['Impact', 'Confidence', 'Effort'],
      stages: [
        { name: 'Sources', sub: 'Tools already in use. They stay the systems of record.', items: ['Search data', 'Web analytics', 'Ads', 'AI search visibility', 'Product and business data', 'Customer conversations'] },
        { name: 'Knowledge', sub: 'What every agent and draft starts from.', items: ['Product facts', 'Positioning and audiences', 'Brand and tone', 'Published content'] },
        { name: 'Signals', sub: 'Agents watch the sources and raise what changed.', items: ['Search', 'Paid growth', 'Competitors and AI search', 'Customer insights', 'Content and messaging', 'Product-to-web gaps'] },
        { name: 'Decisions', sub: 'People review the evidence and choose.', items: [] },
        { name: 'Creation', sub: 'Decisions become drafts, pages and assets.', items: ['Generate', 'Content Studio', 'Checks and approval'] },
        { name: 'Surfaces', sub: 'Where the work reaches people.', items: ['Website', 'Email', 'In-app', 'Paid channels'] },
      ],
    },
    opp: {
      signals: [
        ['Search data', 'Demand for the topic is rising'],
        ['Competitor tracking', 'Competitors are gaining ground on it'],
        ['Customer conversations', 'Customers keep asking for it'],
        ['Product facts', 'The product already does it'],
        ['Published content', 'The website barely mentions it'],
      ],
      title: 'Show what the product already does',
      hyp: 'A page for this use case would meet demand that already exists.',
      levels: ['High', 'High', 'Low'],
      evidence: '5 signals, every source linked',
      actions: ['Create brief', 'Update page', 'Start experiment', 'Dismiss'],
      who: 'Growth lead',
    },
    status: { done: 'Done', live: 'In use', building: 'Being built', planned: 'Planned', vision: 'Vision' },
    phases: [
      ['Website foundation', 'New site and our own CMS', 'done'],
      ['Content Studio and Generate', 'Editing and AI drafts, starting with the blog', 'live'],
      ['Signals', 'Content opportunities every week', 'live'],
      ['Publishing without developers', 'Automated checks, merge and deploy for content', 'building'],
      ['Insights', 'Results tied to the next decision', 'planned'],
      ['Lifecycle', 'Email and in-app messages from the same brief', 'vision'],
      ['Closed loop', 'From signal to result and back', 'vision'],
    ],
  },
  sv: {
    cadence: 'Varje vecka',
    picked: 'Anonyma frågor',
    brief: 'Underlag',
    audience: 'Målgrupp',
    useCase: 'Användningsfall',
    team: 'Teamet',
    ai: 'AI-utkast',
    editor: 'Redaktör',
    signalsSub: 'Lyfter fram veckans ämnesförslag.',
    briefSub: 'Teamet väljer ett ämne och beskriver läsaren.',
    generateSub: 'Skriver ett utkast för den läsaren.',
    studioSub: 'En redaktör granskar och avgör vad som publiceras.',
    draft: 'Utkast',
    review: 'Granskas',
    facts: 'Fakta granskade',
    revised: 'Text bearbetad',
    publish: 'Publicera',
    example: 'Exempel',
    query: 'Hur samlar jag in anonyma frågor?',
    opens: 'Börjar med',
    lecturer: 'Lärare',
    lecturerCtx: 'Föreläsning',
    lecturerTitle: 'Så får du fler studenter att våga ställa frågor',
    lecturerOpen: '”Vilken del ska jag gå igenom igen?”',
    ceo: 'Vd',
    ceoCtx: 'Personalmöte',
    ceoTitle: 'Så tar du upp svåra frågor på nästa personalmöte',
    ceoOpen: '”Vad undviker vi att prata om?”',
    loop: ['Välj ämne', 'Skriv utkast', 'Granska och publicera', 'Följ upp utfallet'],
    inUse: 'I bruk',
    planned: 'Planerat',
    next: 'Nästa steg',
    nextBody: 'Låt utfallet styra nästa ämne',
    wayEdit: 'Öppna, redigera och förhandsgranska.',
    wayBrief: 'Ge ett underlag, få ett utkast.',
    wayAsk: 'Be en agent göra ändringen.',
    ask: 'Hitta alla artiklar som nämner våra gamla priser och förbered uppdateringar.',
    askReply: 'Uppdateringar klara för granskning',
    layer: 'Ett innehållslager',
    layerParts: ['Innehållsmodell', 'Komponenter', 'Bilder', 'Kontroller'],
    editorOk: 'Redaktör godkänner',
    building: 'Byggs nu',
    lanes: [
      { name: 'Innehållsändring', parts: ['Text', 'Metadata', 'Bilder', 'Godkända komponenter'], gates: ['Automatiska kontroller', 'Redaktör godkänner', 'Automatisk merge och publicering', 'Live'] },
      { name: 'Kodändring', parts: ['Nya komponenter', 'Logik', 'Infrastruktur'], gates: ['Automatiska kontroller', 'Granskning av utvecklare', 'Deploy', 'Live'] },
    ],
    designed: 'Designat',
    map: {
      brain: 'En hjärna',
      loop: 'Mätning och lärdomar förs tillbaka till kunskapen',
      opp: 'Möjlighet',
      meters: ['Effekt', 'Säkerhet', 'Insats'],
      stages: [
        { name: 'Källor', sub: 'Verktyg som redan används. De behåller sina data.', items: ['Sökdata', 'Webbanalys', 'Annonser', 'Synlighet i AI-sök', 'Produkt- och affärsdata', 'Kundsamtal'] },
        { name: 'Kunskap', sub: 'Det som varje agent och utkast utgår från.', items: ['Produktfakta', 'Positionering och målgrupper', 'Varumärke och ton', 'Publicerat innehåll'] },
        { name: 'Signaler', sub: 'Agenter bevakar källorna och lyfter det som ändrats.', items: ['Sök', 'Betald tillväxt', 'Konkurrenter och AI-sök', 'Kundinsikter', 'Innehåll och budskap', 'Glapp mellan produkt och webb'] },
        { name: 'Beslut', sub: 'Människor granskar underlaget och väljer.', items: [] },
        { name: 'Produktion', sub: 'Beslut blir utkast, sidor och material.', items: ['Generate', 'Content Studio', 'Kontroller och godkännande'] },
        { name: 'Ytor', sub: 'Där arbetet når människor.', items: ['Webbplats', 'E-post', 'I appen', 'Betalda kanaler'] },
      ],
    },
    opp: {
      signals: [
        ['Sökdata', 'Efterfrågan på ämnet ökar'],
        ['Konkurrentbevakning', 'Konkurrenterna tar mark där'],
        ['Kundsamtal', 'Kunder frågar ofta efter det'],
        ['Produktfakta', 'Produkten kan redan det här'],
        ['Publicerat innehåll', 'Webbplatsen nämner det knappt'],
      ],
      title: 'Visa det produkten redan kan',
      hyp: 'En sida för det här användningsfallet möter en efterfrågan som redan finns.',
      levels: ['Hög', 'Hög', 'Låg'],
      evidence: '5 signaler, alla källor länkade',
      actions: ['Skapa underlag', 'Uppdatera sida', 'Starta experiment', 'Avfärda'],
      who: 'Growth-ansvarig',
    },
    status: { done: 'Klart', live: 'I bruk', building: 'Byggs nu', planned: 'Planerat', vision: 'Vision' },
    phases: [
      ['Ny webbgrund', 'Ny sajt och eget CMS', 'done'],
      ['Content Studio och Generate', 'Redigering och AI-utkast, först för bloggen', 'live'],
      ['Signals', 'Ämnesförslag varje vecka', 'live'],
      ['Publicering utan utvecklare', 'Automatiska kontroller, merge och publicering av innehåll', 'building'],
      ['Insights', 'Utfallet kopplas till nästa beslut', 'planned'],
      ['Lifecycle', 'E-post och meddelanden i appen från samma underlag', 'vision'],
      ['Sluten loop', 'Från signal till resultat och tillbaka', 'vision'],
    ],
  },
} satisfies Record<Lang, unknown>

type Copy = (typeof copy)[Lang]

const v = (vars: Record<string, string | number>) => vars as CSSProperties

const icons = {
  signal: 'M3 12h4l3-8 4 16 3-8h4',
  person: 'M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-8 10a8 8 0 0 1 16 0',
  target: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-4a5 5 0 1 0 0-10 5 5 0 0 0 0 10Zm0-5h.01',
  edit: 'M11 4H5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2v-6M9 15l3.5-.8L21 5.7 18.3 3 9.8 11.5Z',
  bars: 'M5 20v-7m7 7V4m7 16v-10',
  search: 'M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13Zm5-1.5L20 20',
  check: 'M5 12.5 10 17.5 19 7',
  code: 'm8 7-5 5 5 5m8-10 5 5-5 5m-3-13-4 16',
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
    <path d={d} stroke={planned ? 'var(--mt-planned)' : 'currentColor'} strokeOpacity={planned ? 0.9 : 0.22} strokeWidth={planned ? 2 : 1.5} strokeDasharray={planned ? '2 9' : undefined} strokeLinecap="round" />
    {!planned && (
      <path className="ill-wire" style={v({ '--n': n })} d={d} pathLength={100} stroke={warm ? '#FF8773' : 'var(--mt-signal)'} strokeWidth="2.5" strokeLinecap="round" strokeDasharray="10 90" />
    )}
  </g>
)

const Lines = ({ widths }: { widths: number[] }) => (
  <span className="mt-lines">
    {widths.map((w, i) => (
      <i key={i} style={v({ '--w': `${w}%`, '--n': i })} />
    ))}
  </span>
)

// The week's topics: one picked, the rest left unnamed
const Topics = ({ picked }: { picked: string }) => (
  <ul className="mt-topics">
    <li style={v({ '--w': '62%' })}><i /></li>
    <li className="is-picked"><b>{picked}</b><span className="hv-tick"><Icon d={icons.check} /></span></li>
    <li style={v({ '--w': '46%' })}><i /></li>
    <li style={v({ '--w': '54%' })}><i /></li>
  </ul>
)

// The brief the team writes: who reads, and what for
const Brief = ({ c }: { c: Copy }) => (
  <dl className="mt-brief">
    <div><dt><Icon d={icons.person} />{c.audience}</dt><dd>{c.lecturer}</dd></div>
    <div><dt><Icon d={icons.target} />{c.useCase}</dt><dd>{c.lecturerCtx}</dd></div>
  </dl>
)

const Head = ({ name, status }: { name: string; status: string }) => (
  <span className="mt-head">
    <span className="hv-dots"><i /><i /><i /></span>
    <span className="mt-mono">{name}</span>
    <span className="mt-status"><i />{status}</span>
  </span>
)

// The editor's hand: a named cursor, the way shared documents show a person
const Cursor = ({ label }: { label: string }) => (
  <span className="mt-cursor">
    <svg viewBox="0 0 16 16"><path d="M2 1.5 13.6 6.9 8.5 8.6 6.7 13.8Z" fill="#FF8773" stroke="#06100F" strokeWidth="1" strokeLinejoin="round" /></svg>
    <b>{label}</b>
  </span>
)

// The article on paper, mid-review: one line struck and rewritten by the editor
const Sheet = ({ c, className = '', quote }: { c: Copy; className?: string; quote?: boolean }) => (
  <div className={`mt-sheet t-light ${className}`}>
    <Head name="content-studio" status={c.review} />
    <span className="mt-tags"><span>{c.lecturer}</span><span>{c.lecturerCtx}</span></span>
    <p className="mt-title">{c.lecturerTitle}</p>
    {quote && <p className="mt-open">{c.lecturerOpen}</p>}
    <Lines widths={[100, 93]} />
    <span className="mt-edit"><s /><u /><i /><Cursor label={c.editor} /></span>
    <Lines widths={[96, 58]} />
    <span className="mt-foot">
      <span className="mt-ok"><Icon d={icons.check} />{c.facts}</span>
      <span className="mt-ok"><Icon d={icons.check} />{c.revised}</span>
      <span className="mt-publish">{c.publish}</span>
    </span>
  </div>
)

// ── HERO: the signal ripples out, the brief shapes it, the article lands ─────
const blips: [number, number][] = [[372, 86], [530, 150], [470, 44], [560, 520], [300, 566]]

export function GrowthshipHero({ lang }: { lang: Lang }) {
  const c = copy[lang]
  return (
    <div className="mt-visual" aria-hidden="true">
      <div className="mt-hv">
        <svg className="mt-fill" viewBox="0 0 600 600" fill="none">
          {[96, 176, 262, 354, 452].map((r, i) => (
            <circle key={r} className="mt-ripple" style={v({ '--n': i })} cx="104" cy="462" r={r} stroke="#A5DBC2" strokeOpacity={0.3 - i * 0.045} strokeDasharray={i % 2 ? '2 8' : undefined} />
          ))}
          <Wire d="M104 96 V 400" warm />
          <Wire d="M104 462 H 290 C 350 462, 372 440, 372 400" n={3} />
          {blips.map(([x, y], i) => (
            <g key={x}>
              <circle className="ill-ping" style={v({ '--n': i })} cx={x} cy={y} r="10" fill="#A5DBC2" fillOpacity="0.22" />
              <circle cx={x} cy={y} r="3.5" fill="#A5DBC2" />
            </g>
          ))}
        </svg>
        <Sheet c={c} quote className="mt-hv-sheet" />
        <div className="mt-card mt-hv-signals">
          <Head name="signals" status={c.cadence} />
          <Topics picked={c.picked} />
        </div>
        <div className="mt-card mt-hv-brief">
          <span className="mt-mono">{c.brief}</span>
          <Brief c={c} />
        </div>
        <Core />
        <span className="mt-chip">Generate</span>
      </div>
    </div>
  )
}

// ── SYSTEM: four stations, and who is at work in each ────────────────────────
export function SystemScene({ lang }: { lang: Lang }) {
  const c = copy[lang]
  const steps = [
    {
      name: 'Signals', role: c.cadence, sub: c.signalsSub,
      body: (
        <div className="mt-card">
          <span className="mt-wavebox">
            <svg className="mt-wave" viewBox="0 0 240 56" fill="none" preserveAspectRatio="none">
              <path d="M0 40 C 22 40, 26 26, 44 28 S 70 44, 88 36 S 108 8, 126 10 S 150 38, 170 34 S 204 22, 240 30" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
              <path className="mt-wave-run" pathLength={100} d="M0 40 C 22 40, 26 26, 44 28 S 70 44, 88 36 S 108 8, 126 10 S 150 38, 170 34 S 204 22, 240 30" stroke="#A5DBC2" strokeWidth="2" strokeLinecap="round" strokeDasharray="14 86" vectorEffect="non-scaling-stroke" />
            </svg>
            <span className="mt-peak"><i /></span>
          </span>
          <Topics picked={c.picked} />
        </div>
      ),
    },
    {
      name: c.brief, role: c.team, sub: c.briefSub,
      body: (
        <div className="mt-card">
          <span className="mt-pick"><Icon d={icons.check} />{c.picked}</span>
          <span className="mt-link" />
          <Brief c={c} />
        </div>
      ),
    },
    {
      name: 'Generate', role: c.ai, sub: c.generateSub,
      body: (
        <div className="mt-card mt-gen">
          <Core />
          <span className="mt-ghost">
            <span className="mt-mono">{c.draft}</span>
            <Lines widths={[74, 100, 92, 96, 61]} />
          </span>
        </div>
      ),
    },
    {
      name: 'Content Studio', role: c.editor, sub: c.studioSub,
      body: (
        <Sheet c={c} quote />
      ),
    },
  ]
  return (
    <div className="mt-scene mt-system t-dark" aria-hidden="true">
      <div className="mt-flow">
        <span className="mt-rail"><i /></span>
        {steps.map((s, i) => (
          <div key={s.name} className={`mt-step mt-step-${i + 1}`}>
            <span className="mt-step-n">{`0${i + 1}`}</span>
            <span className="mt-step-head"><b>{s.name}</b><span className="mt-role">{s.role}</span></span>
            <small>{s.sub}</small>
            <div className="mt-step-body">{s.body}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

// ── EXAMPLE: one query, two rooms, two articles ──────────────────────────────
// A lecture hall seen from the back: one hand goes up.
const LectureHall = () => (
  <svg viewBox="0 0 400 132" fill="none">
    <rect x="130" y="6" width="140" height="38" rx="8" fill="currentColor" fillOpacity="0.07" stroke="currentColor" strokeOpacity="0.2" />
    <path d="M146 19h62M146 31h38" stroke="currentColor" strokeOpacity="0.3" strokeWidth="3" strokeLinecap="round" />
    {[[62, 7, 0.16], [88, 9, 0.24], [116, 11, 0.34]].map(([y, count, o], row) =>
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
    <path d="M273 103 281 72" stroke="#FF8773" strokeWidth="5" strokeLinecap="round" />
    <circle className="ill-ping" cx="282" cy="68" r="14" fill="#FF8773" fillOpacity="0.22" />
    <circle cx="282" cy="68" r="5" fill="#FF8773" />
  </svg>
)

// An all-hands: anonymous questions rise from the room to the stage.
const AllHands = () => (
  <svg viewBox="0 0 400 132" fill="none">
    <path d="M40 132a160 112 0 0 1 320 0M84 132a116 80 0 0 1 232 0M128 132a72 48 0 0 1 144 0" stroke="currentColor" strokeOpacity="0.2" strokeWidth="1.5" strokeDasharray="2 7" strokeLinecap="round" />
    {[[160, 112, 11], [116, 80, 8], [72, 48, 5]].map(([rx, ry, count], ring) =>
      Array.from({ length: count }, (_, i) => {
        const a = Math.PI * ((i + 0.5) / count)
        return <circle key={`${ring}-${i}`} cx={(200 - rx * Math.cos(a)).toFixed(1)} cy={(132 - ry * Math.sin(a)).toFixed(1)} r="6" fill="currentColor" fillOpacity={0.2 + ring * 0.12} />
      }),
    )}
    <circle cx="200" cy="118" r="9" fill="#A5DBC2" />
    <path d="M184 136a16 13 0 0 1 32 0Z" fill="#A5DBC2" />
    {[[70, 26, 0], [306, 22, 1], [348, 74, 2]].map(([x, y, n]) => (
      <g key={x} className="ill-node" style={v({ '--n': n })}>
        <path d={`M${x - 20} ${y - 14}h40a7 7 0 0 1 7 7v14a7 7 0 0 1-7 7h-26l-9 8v-8h-5a7 7 0 0 1-7-7v-14a7 7 0 0 1 7-7Z`} fill={n === 1 ? '#FF8773' : 'rgba(255,255,255,0.1)'} stroke={n === 1 ? '#FF8773' : 'currentColor'} strokeOpacity={n === 1 ? 1 : 0.35} />
        <path d={`M${x - 12} ${y}h24`} stroke={n === 1 ? '#06100F' : 'currentColor'} strokeOpacity={n === 1 ? 0.8 : 0.6} strokeWidth="3" strokeLinecap="round" strokeDasharray="1 7" />
      </g>
    ))}
  </svg>
)

export function ExampleScene({ lang }: { lang: Lang }) {
  const c = copy[lang]
  const articles = [
    { art: <LectureHall />, who: c.lecturer, ctx: c.lecturerCtx, title: c.lecturerTitle, open: c.lecturerOpen, theme: 't-light' },
    { art: <AllHands />, who: c.ceo, ctx: c.ceoCtx, title: c.ceoTitle, open: c.ceoOpen, theme: 't-dark' },
  ]
  return (
    <div className="mt-scene mt-example" aria-hidden="true">
      <span className="mt-flag">{c.example}</span>
      <div className="mt-search">
        <Icon d={icons.search} />
        <span>{c.query}</span>
        <i />
      </div>
      <svg className="mt-split" viewBox="0 0 1000 84" fill="none" preserveAspectRatio="none">
        <Wire d="M500 0 C 500 56, 250 28, 250 84" warm />
        <Wire d="M500 0 C 500 56, 750 28, 750 84" n={2} />
      </svg>
      <div className="mt-articles">
        {articles.map((a) => (
          <div key={a.who} className={`mt-article ${a.theme}`}>
            <div className="mt-art">{a.art}</div>
            <span className="mt-tags"><span>{a.who}</span><span>{a.ctx}</span></span>
            <p className="mt-title">{a.title}</p>
            <p className="mt-quote"><span className="mt-mono">{c.opens}</span>{a.open}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

// ── INSIGHTS: one ring. Half of it runs today, half is still dashed ──────────
export function InsightsScene({ lang }: { lang: Lang }) {
  const c = copy[lang]
  const nodes = [
    { name: 'Signals', icon: icons.signal },
    { name: 'Generate', icon: null },
    { name: 'Content Studio', icon: icons.edit },
    { name: 'Insights', icon: icons.bars },
  ]
  const chevron = 'M-4 -6 3 0-4 6'
  return (
    <div className="mt-scene mt-loop" aria-hidden="true"><div className="mt-loop-in">
      <svg className="mt-fill" viewBox="0 0 560 560" fill="none">
        <circle cx="280" cy="280" r="128" stroke="currentColor" strokeOpacity="0.08" />
        <circle cx="280" cy="280" r="252" stroke="currentColor" strokeOpacity="0.06" strokeDasharray="2 8" />
        <path d="M280 90 A190 190 0 0 1 280 470" stroke="var(--mt-signal)" strokeOpacity="0.16" strokeWidth="9" strokeLinecap="round" />
        <Wire d="M280 90 A190 190 0 0 1 470 280" />
        <Wire d="M470 280 A190 190 0 0 1 280 470" n={3} warm />
        <Wire d="M280 470 A190 190 0 0 1 90 280" planned />
        <Wire d="M90 280 A190 190 0 0 1 280 90" planned />
        <g strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d={chevron} transform="translate(414.4 145.6) rotate(45)" stroke="var(--mt-signal)" />
          <path d={chevron} transform="translate(414.4 414.4) rotate(135)" stroke="var(--mt-signal)" />
          <path d={chevron} transform="translate(145.6 414.4) rotate(225)" stroke="var(--mt-planned)" />
          <path d={chevron} transform="translate(145.6 145.6) rotate(315)" stroke="var(--mt-planned)" />
        </g>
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
    </div>
      <p className="mt-key"><span>{c.inUse}</span><span className="is-planned">{c.planned}</span></p>
    </div>
  )
}

// ── INTERFACES: three ways into the same content, one way out ────────────────
export function InterfacesScene({ lang }: { lang: Lang }) {
  const c = copy[lang]
  const ways = [
    {
      name: 'Content Studio', role: c.editor, sub: c.wayEdit,
      body: (
        <div className="mt-sheet t-light">
          <p className="mt-title">{c.lecturerTitle}</p>
          <Lines widths={[100, 88]} />
          <span className="mt-edit"><s /><u /><i /><Cursor label={c.editor} /></span>
          <Lines widths={[64]} />
        </div>
      ),
    },
    {
      name: 'Generate', role: c.ai, sub: c.wayBrief,
      body: (
        <div className="mt-card">
          <Brief c={c} />
          <span className="mt-gen-row">
            <Core />
            <span className="mt-ghost"><Lines widths={[100, 84, 62]} /></span>
          </span>
        </div>
      ),
    },
    {
      name: 'Claude Cowork', role: 'MCP', sub: c.wayAsk,
      body: (
        <div className="mt-card">
          <span className="mt-mono">{c.example}</span>
          <p className="mt-bubble">{c.ask}</p>
          <span className="mt-reply"><Spark /><span className="mt-ok"><Icon d={icons.check} />{c.askReply}</span></span>
        </div>
      ),
    },
  ]
  return (
    <div className="mt-scene mt-ways t-dark" aria-hidden="true">
      <div className="mt-ways-in">
        <div className="mt-ways-grid">
          {ways.map((w) => (
            <div key={w.name} className="mt-way">
              <span className="mt-step-head"><b>{w.name}</b><span className="mt-role">{w.role}</span></span>
              <small>{w.sub}</small>
              {w.body}
            </div>
          ))}
        </div>
        <svg className="mt-join" viewBox="0 0 1000 70" fill="none" preserveAspectRatio="none">
          <Wire d="M166 0 C 166 46, 500 24, 500 70" warm />
          <Wire d="M500 0 V 70" n={2} />
          <Wire d="M834 0 C 834 46, 500 24, 500 70" n={4} />
        </svg>
        <div className="mt-layer">
          <b>{c.layer}</b>
          <span className="mt-tags">{c.layerParts.map((part) => <span key={part}>{part}</span>)}</span>
          <span className="mt-ok"><Icon d={icons.check} />{c.editorOk}</span>
          <span className="mt-publish">{c.publish}</span>
        </div>
      </div>
    </div>
  )
}

// ── REVIEW: the kind of change decides which gates it passes ─────────────────
export function ReviewScene({ lang }: { lang: Lang }) {
  const c = copy[lang]
  // per lane: which gate is a person, which one is not live yet
  const marks = [['', 'is-human', 'is-planned', 'is-live'], ['', 'is-human', '', 'is-live']]
  return (
    <div className="mt-scene mt-review" aria-hidden="true"><div className="mt-review-in">
      {c.lanes.map((lane, i) => (
        <div key={lane.name} className={`mt-lane ${i ? 't-dark' : 't-light'}`}>
          <div className="mt-lane-head">
            <span className="mt-icon"><Icon d={i ? icons.code : icons.edit} /></span>
            <b>{lane.name}</b>
            <span className="mt-tags">{lane.parts.map((part) => <span key={part}>{part}</span>)}</span>
          </div>
          <ol className="mt-gates">
            {lane.gates.map((gate, g) => (
              <li key={gate} className={marks[i][g]}>
                {gate}
                {marks[i][g] === 'is-planned' && <span className="mt-flag">{c.building}</span>}
              </li>
            ))}
          </ol>
        </div>
      ))}
    </div></div>
  )
}

// ── ROADMAP: what is done, what runs, what is being built, what is still ahead
export function RoadmapScene({ lang }: { lang: Lang }) {
  const c = copy[lang]
  return (
    <div className="mt-scene mt-road t-dark" aria-hidden="true">
      <ol className="mt-phases">
        {c.phases.map(([name, sub, state], i) => (
          <li key={name} className={`is-${state}`}>
            <span className="mt-step-n">{`0${i + 1}`}</span>
            <span className="mt-phase"><b>{name}</b><small>{sub}</small></span>
            <span className="mt-role">{c.status[state as keyof typeof c.status]}</span>
          </li>
        ))}
      </ol>
    </div>
  )
}

// ── MAP: the whole system on one rail. Three stages share one brain ──────────
// Per stage: its status chip, and which of its items are in use ('l'),
// designed ('d') or simply there ('n').
const mapMarks: { chip: 'none' | 'building' | 'live' | 'designed'; items: string }[] = [
  { chip: 'none', items: 'nnnnnn' },
  { chip: 'building', items: 'nnnn' },
  { chip: 'none', items: 'lddddd' },
  { chip: 'designed', items: '' },
  { chip: 'live', items: 'lll' },
  { chip: 'none', items: 'lddd' },
]

export function MapScene({ lang }: { lang: Lang }) {
  const c = copy[lang]
  const chips = { none: '', building: c.building, live: c.inUse, designed: c.designed }
  return (
    <div className="mt-scene mt-map t-dark" aria-hidden="true">
      <div className="mt-map-in">
        <div className="mt-map-grid">
          <span className="mt-map-brain"><b><Spark />{c.map.brain}</b></span>
          <span className="mt-rail"><i /></span>
          {c.map.stages.map((st, i) => (
            <div key={st.name} className={`mt-stage mt-stage-${i + 1} is-${mapMarks[i].chip}`}>
              <span className="mt-step-n">{`0${i + 1}`}</span>
              <span className="mt-step-head">
                <b>{st.name}</b>
                {chips[mapMarks[i].chip] && <span className="mt-role">{chips[mapMarks[i].chip]}</span>}
              </span>
              <small>{st.sub}</small>
              {i === 3 ? (
                <div className="mt-feed">
                  <span style={v({ '--w': '70%' })}><i /></span>
                  <span className="is-picked"><b>{c.map.opp}</b><em className="hv-tick"><Icon d={icons.check} /></em></span>
                  <span style={v({ '--w': '52%' })}><i /></span>
                  <span className="mt-tags">{c.map.meters.map((m) => <span key={m}>{m}</span>)}</span>
                </div>
              ) : (
                <ul className="mt-map-items">
                  {st.items.map((item, k) => <li key={item} className={`is-${mapMarks[i].items[k]}`}>{item}</li>)}
                </ul>
              )}
            </div>
          ))}
        </div>
        <p className="mt-map-loop"><span>{c.map.loop}</span></p>
        <p className="mt-key"><span>{c.inUse}</span><span className="is-planned">{c.designed}</span></p>
      </div>
    </div>
  )
}

// ── OPPORTUNITY: five observations, one card, one person's choice ────────────
export function OpportunityScene({ lang }: { lang: Lang }) {
  const c = copy[lang]
  const fills = [86, 78, 28]
  return (
    <div className="mt-scene mt-opp" aria-hidden="true">
      <span className="mt-flag">{c.example}</span>
      <div className="mt-opp-in">
        <ul className="mt-opp-signals">
          {c.opp.signals.map(([source, text]) => (
            <li key={source}><span className="mt-mono">{source}</span><b>{text}</b></li>
          ))}
        </ul>
        <svg className="mt-opp-wires" viewBox="0 0 120 500" fill="none" preserveAspectRatio="none">
          {[50, 150, 250, 350, 450].map((y, i) => (
            <Wire key={y} d={`M0 ${y} C 70 ${y}, 50 250, 120 250`} n={i} warm={i === 2} />
          ))}
        </svg>
        <div className="mt-opp-card t-dark">
          <span className="mt-opp-head"><span className="mt-mono">{c.map.opp}</span><span className="mt-role">{c.designed}</span></span>
          <p className="mt-title">{c.opp.title}</p>
          <p className="mt-opp-hyp">{c.opp.hyp}</p>
          <dl className="mt-meters">
            {c.map.meters.map((m, i) => (
              <div key={m}><dt>{m}</dt><dd><i style={v({ '--w': `${fills[i]}%` })} /></dd><dd>{c.opp.levels[i]}</dd></div>
            ))}
          </dl>
          <span className="mt-opp-foot"><span className="mt-ok"><Icon d={icons.check} />{c.opp.evidence}</span><span className="mt-mono">{c.opp.actions[3]}</span></span>
          <span className="mt-opp-actions">
            <span>{c.opp.actions[1]}</span>
            <span>{c.opp.actions[2]}</span>
            <span className="is-picked">{c.opp.actions[0]}<Cursor label={c.opp.who} /></span>
          </span>
        </div>
      </div>
    </div>
  )
}
