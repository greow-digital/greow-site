// ── Mentimeter: The Growthship ───────────────────────────────────────────────
// A shorter case format than CaseStudy in work.ts: no testimonial and no result
// figures, because none are claimed. What is planned is always said to be planned. `*phrase*` in a title marks the italic
// accent. Scene labels live with the illustrations (MentimeterScenes.tsx).

import type { Lang } from './work'

export type MentimeterScene = 'map' | 'opportunity' | 'system' | 'example' | 'interfaces' | 'review' | 'insights' | 'roadmap'

export interface MentimeterSection {
  title: string
  body: string[]
  // Short titled points shown as a grid under the text.
  cards?: { title: string; body: string }[]
  scene?: { key: MentimeterScene; alt: string }
}

export interface MentimeterCase {
  slug: 'mentimeter'
  client: string
  title: string
  intro: string
  meta: { label: string; value: string }[]
  sections: MentimeterSection[]
  cta: { heading: string; button: string; service: { label: string; href: string } }
  seo: { title: string; description: string }
  // Share image (1200 × 630), also the Article image in the structured data.
  heroImage: { src: string; alt: string }
}

/** Title without the accent markers, for metadata and structured data. */
export const plainTitle = (title: string) => title.replace(/\*/g, '')

export const mentimeterCase: Record<Lang, MentimeterCase> = {
  en: {
    slug: 'mentimeter',
    client: 'Mentimeter',
    title: 'Building *The Growthship* at Mentimeter.',
    intro: 'As Interim VP Growth, I led the rebuild of Mentimeter’s website. We replaced Contentful with a custom CMS and built The Growthship to connect SEO research, AI drafting and editorial review.',
    meta: [
      { label: 'Role', value: 'Interim VP Growth' },
      { label: 'Scope', value: 'Website, custom CMS and AI workflow' },
      { label: 'Modules', value: 'Signals · Generate · Content Studio' },
      { label: 'Status', value: 'Ongoing' },
    ],
    sections: [
      {
        title: 'Why build our own CMS?',
        body: [
          'In the summer of 2026 we decided to rebuild Mentimeter’s website from the ground up, so that people and AI agents could work on it together. That meant leaving Contentful and building a CMS we own.',
          'Owning it lets us decide how content is structured, how agents work with it and which checks run before anything is published.',
          'Publishing was the last step. The harder decisions came earlier. Which topic deserves a new article? Who is it for? What should that reader be able to do afterwards? I wanted those decisions to shape the draft. So we started with the blog and built the editorial workflow into the platform.',
        ],
      },
      {
        title: 'Where growth work *gets stuck.*',
        body: [
          'Most growth teams run into the same six limits. They shaped what we chose to build.',
          'The Growthship is our answer: one shared base for seeing what is happening, deciding what to do, doing it and learning from it.',
        ],
        cards: [
          { title: 'Scattered knowledge', body: 'Product facts, positioning, customer insight and performance data live in different places, and a lot of it only in people’s heads.' },
          { title: 'Manual analysis', body: 'Specialists move between tools and exports to work out what changed. An insight only appears when someone goes looking.' },
          { title: 'Too many handoffs', body: 'A simple page change can pass through marketing, copy, design, development, SEO and analytics. Every handoff adds waiting.' },
          { title: 'Limited capacity', body: 'How much gets done depends on how many people have time. Good ideas stay untested because testing them costs too much.' },
          { title: 'Siloed channels', body: 'SEO, paid, lifecycle and product marketing use different tools and goals. What one channel learns rarely reaches the next.' },
          { title: 'Lost learning', body: 'Each new initiative starts by gathering the context again. Results are written down but seldom shape the next decision.' },
        ],
      },
      {
        title: 'One brain. *Many places to act.*',
        body: [
          'The Growthship sits on top of the tools the company already uses. They stay the systems of record. What it adds is one shared layer of knowledge and analysis.',
          'Work moves through it in the same order every time. Knowledge about the product, the market and what is already published gives context. Agents watch the sources and raise signals. People decide what to act on. Generate and Content Studio turn the decision into work, and the result is measured and fed back.',
          'The website is the first place it acts. Email, in-app messages and paid channels are designed to draw on the same brain. The map shows what runs today and what is still a design.',
        ],
        scene: {
          key: 'map',
          alt: 'System map in six stages: sources, knowledge, signals, decisions, creation and surfaces, with measurement feeding back into knowledge. Search signals, Generate, Content Studio and the website are in use. The shared decision feed, the other signal areas and the other surfaces are designed.',
        },
      },
      {
        title: 'Five signals. *One opportunity.*',
        body: [
          'A single number rarely tells you what to do. The design brings observations from different sources together when they point at the same thing.',
          'Each opportunity shows its evidence, a hypothesis, the expected impact, how confident the system is and how much work it would take. A person decides what happens next: write a brief, update a page, start an experiment or dismiss it. Dismissed ideas are saved with the reason, so the same suggestion does not keep coming back.',
          'Signals does a first version of this for content today. The shared feed across all sources is the next layer, and it is not built yet.',
        ],
        scene: {
          key: 'opportunity',
          alt: 'Example. Five observations from search data, competitor tracking, customer conversations, product facts and published content are combined into one opportunity with impact, confidence and effort. A person chooses to create a brief.',
        },
      },
      {
        title: 'From a weekly signal *to a published post.*',
        body: [
          'Signals flags content opportunities each week. The team picks one and defines the audience and use case. Generate uses that brief to draft the post. In Content Studio, an editor checks the facts, revises the copy and decides what goes live.',
          'A signal can be an article that has lost traffic, a topic more people are searching for, or a page that many see but few click. Instead of someone checking every tool each week, the suggestions arrive ready to decide on.',
        ],
        scene: {
          key: 'system',
          alt: 'Four steps: Signals flags a topic, the team writes a brief with the audience and use case, Generate drafts the post, and an editor reviews and publishes it in Content Studio.',
        },
      },
      {
        title: 'One search query. *Two different articles.*',
        body: [
          'Take anonymous Q&A. A lecturer wants to hear from students who rarely speak up. A CEO wants employees to ask difficult questions at an all-hands meeting. For the lecturer, the article might open with “Which part should I explain again?” For the CEO, “What are we avoiding talking about?”',
          'The same goes for an HR lead who wants more honest feedback, or a facilitator who wants a workshop to come alive. Generate works from the brief and from shared knowledge about the product and the audience, so each draft starts with the right reader.',
        ],
        scene: {
          key: 'example',
          alt: 'Example article ideas for a lecturer encouraging participation and a CEO inviting difficult questions.',
        },
      },
      {
        title: 'Three ways in. *One way to publish.*',
        body: [
          'The same content can be reached in three ways. An editor opens it in Content Studio. A marketer gives Generate a brief and gets a draft back. Or someone asks an AI agent in Claude Cowork, which works with Content Studio through an MCP connection.',
          'All three use the same content model, components and checks, and everything is published the same way. People can pick the way of working that fits the task, and we maintain one system instead of three.',
          'The Claude Cowork connection is the newest of the three and is still being extended. Wider use in the team is the next step.',
        ],
        scene: {
          key: 'interfaces',
          alt: 'Three ways to work with the same content: editing in Content Studio, briefing Generate, or asking an agent in Claude Cowork. All three lead to one content layer, an editor’s approval and publishing.',
        },
      },
      {
        title: 'Anyone can start. *The change decides the review.*',
        body: [
          'In the old way of working, a marketer writes a brief, a designer draws it, a developer builds it and several people review it. We want more of that collaboration to happen directly in a working version.',
          'That only works on firm ground. Engineering builds the foundations, the reusable components and the automated checks. Inside those limits a content change needs an editor’s approval, while new components and logic still go through engineering review.',
          'Today an editor approves every change. We are now building automatic merge and deploy for changes that only touch content.',
        ],
        scene: {
          key: 'review',
          alt: 'Two paths to the live site. A content change passes automated checks and an editor’s approval; automatic merge and deploy is being built. A code change passes automated checks and engineering review before deploy.',
        },
      },
      {
        title: 'What changed for the team?',
        body: [
          'The team now has a repeatable way to turn an SEO opportunity into a draft inside its own CMS. The same brief guides the editor’s review: would this article actually help a lecturer get that first question from a quiet room?',
          'Next, we plan to build Insights so the team can see which articles lead to sign-ups and use that evidence to choose what to update or write next.',
        ],
        scene: {
          key: 'insights',
          alt: 'A loop of four modules. Signals, Generate and Content Studio are in use. Insights is planned: article performance would inform the next editorial decision.',
        },
      },
      {
        title: 'What is built. *What comes next.*',
        body: [
          'The Growthship is being built in phases, and each phase has to earn the next one.',
          'The long-term goal is a closed loop. Every initiative should be traceable back to the signal and the hypothesis behind it, and its result, good or bad, should inform the next decision.',
          'We will judge it on three things: business impact, how quickly work moves from signal to shipped, and how fast the team learns. It is too early to put numbers on that, so this case has none.',
        ],
        scene: {
          key: 'roadmap',
          alt: 'Seven phases. The website foundation is done. Content Studio, Generate and Signals are in use. Publishing without developers is being built. Insights is planned. Lifecycle and the closed loop are the longer-term vision.',
        },
      },
    ],
    cta: {
      heading: 'Where does your content workflow slow down?',
      button: 'Book a call',
      service: { label: 'Explore AI GTM systems', href: '/ai-gtm-systems/' },
    },
    seo: {
      title: 'Mentimeter’s AI Growth Platform | The Growthship | Greow',
      description: 'How Greow led the move from Contentful to The Growthship at Mentimeter, connecting SEO opportunities, AI drafting and editorial review in a custom CMS.',
    },
    heroImage: {
      src: '/images/mentimeter/og-mentimeter-en.jpg',
      alt: 'The Growthship at Mentimeter, from Signals to Generate and Content Studio.',
    },
  },
  sv: {
    slug: 'mentimeter',
    client: 'Mentimeter',
    title: 'Så byggde vi *The Growthship* på Mentimeter.',
    intro: 'Som Interim VP Growth ledde jag ombyggnaden av Mentimeters webbplats. Vi ersatte Contentful med ett eget CMS och byggde The Growthship för att samla SEO-analys, AI-utkast och redaktionell granskning i ett flöde.',
    meta: [
      { label: 'Roll', value: 'Interim VP Growth' },
      { label: 'Omfattning', value: 'Webbplats, eget CMS och AI-flöde' },
      { label: 'Moduler', value: 'Signals · Generate · Content Studio' },
      { label: 'Status', value: 'Pågående' },
    ],
    sections: [
      {
        title: 'Varför bygga ett eget CMS?',
        body: [
          'Sommaren 2026 bestämde vi oss för att bygga om Mentimeters webbplats från grunden, så att människor och AI-agenter kan arbeta med den tillsammans. Det innebar att lämna Contentful och bygga ett CMS som vi äger själva.',
          'När vi äger det kan vi själva bestämma hur innehållet struktureras, hur agenter arbetar med det och vilka kontroller som görs innan något publiceras.',
          'Publiceringen var sista steget. De svåra besluten kom tidigare. Vilka ämnen förtjänar en egen artikel? Vem skriver vi för? Vad ska läsaren kunna göra efteråt? Jag ville att de besluten skulle styra redan det första utkastet. Därför började vi med bloggen och byggde in det redaktionella arbetet i plattformen.',
        ],
      },
      {
        title: 'Där tillväxtarbetet *fastnar.*',
        body: [
          'De flesta growth-team stöter på samma sex begränsningar. De avgjorde vad vi valde att bygga.',
          'The Growthship är vårt svar: en gemensam grund för att se vad som händer, bestämma vad som ska göras, göra det och lära av det.',
        ],
        cards: [
          { title: 'Utspridd kunskap', body: 'Produktfakta, positionering, kundinsikter och resultatdata finns på olika ställen, och mycket finns bara i huvudet på enskilda personer.' },
          { title: 'Manuell analys', body: 'Specialister går mellan verktyg och exporter för att förstå vad som har ändrats. En insikt dyker upp först när någon letar efter den.' },
          { title: 'För många överlämningar', body: 'En enkel ändring på en sida kan passera marknad, copy, design, utveckling, SEO och analys. Varje överlämning innebär väntan.' },
          { title: 'Begränsad kapacitet', body: 'Hur mycket som blir gjort beror på hur många som har tid. Bra idéer testas aldrig eftersom det kostar för mycket.' },
          { title: 'Kanaler i silor', body: 'SEO, betald annonsering, lifecycle och produktmarknadsföring har olika verktyg och mål. Det en kanal lär sig når sällan nästa.' },
          { title: 'Lärdomar som försvinner', body: 'Varje nytt initiativ börjar med att samla ihop sammanhanget igen. Resultaten skrivs ner men påverkar sällan nästa beslut.' },
        ],
      },
      {
        title: 'En hjärna. *Flera ytor att agera på.*',
        body: [
          'The Growthship ligger ovanpå de verktyg som företaget redan använder. De fortsätter att vara källan till sina data. Det som tillkommer är ett gemensamt lager av kunskap och analys.',
          'Arbetet går igenom samma steg varje gång. Kunskap om produkten, marknaden och det som redan är publicerat ger sammanhang. Agenter bevakar källorna och lyfter fram signaler. Människor bestämmer vad som ska göras. Generate och Content Studio gör beslutet till färdigt arbete, och resultatet mäts och förs tillbaka.',
          'Webbplatsen är det första stället där det händer. E-post, meddelanden i appen och betalda kanaler är tänkta att använda samma hjärna. Kartan visar vad som används i dag och vad som fortfarande är en design.',
        ],
        scene: {
          key: 'map',
          alt: 'Systemkarta i sex steg: källor, kunskap, signaler, beslut, produktion och ytor, där mätningen förs tillbaka till kunskapen. Söksignaler, Generate, Content Studio och webbplatsen används i dag. Det gemensamma beslutsflödet, övriga signalområden och övriga ytor är designade.',
        },
      },
      {
        title: 'Fem signaler. *En möjlighet.*',
        body: [
          'En enskild siffra säger sällan vad man ska göra. Tanken är att föra ihop iakttagelser från olika källor när de pekar på samma sak.',
          'Varje möjlighet visar sitt underlag, en hypotes, förväntad effekt, hur säkert systemet är och hur mycket arbete som krävs. En människa bestämmer vad som händer sedan: skriva ett underlag, uppdatera en sida, starta ett experiment eller avfärda förslaget. Avfärdade förslag sparas med orsaken, så att samma förslag inte kommer tillbaka gång på gång.',
          'Signals gör en första version av det här för innehåll i dag. Det gemensamma flödet över alla källor är nästa lager, och det är inte byggt än.',
        ],
        scene: {
          key: 'opportunity',
          alt: 'Exempel. Fem iakttagelser från sökdata, konkurrentbevakning, kundsamtal, produktfakta och publicerat innehåll förs ihop till en möjlighet med effekt, säkerhet och arbetsinsats. En människa väljer att skapa ett underlag.',
        },
      },
      {
        title: 'Från veckans förslag *till publicerad artikel.*',
        body: [
          'Varje vecka lyfter Signals fram nya ämnesförslag. Teamet väljer ett ämne och beskriver vem läsaren är och vad hen behöver hjälp med. Generate skriver ett utkast utifrån det underlaget. I Content Studio granskar en redaktör fakta, bearbetar texten och avgör vad som publiceras.',
          'En signal kan vara en artikel som har tappat trafik, ett ämne som allt fler söker på eller en sida som många ser men få klickar på. I stället för att någon går igenom alla verktyg varje vecka kommer förslagen färdiga att ta ställning till.',
        ],
        scene: {
          key: 'system',
          alt: 'Fyra steg: Signals lyfter fram ett ämne, teamet beskriver målgrupp och användningsfall, Generate skriver ett utkast och en redaktör granskar och publicerar i Content Studio.',
        },
      },
      {
        title: 'En sökning. *Två olika artiklar.*',
        body: [
          'Ta anonyma frågor som exempel. En lärare vill få med studenter som sällan räcker upp handen. En vd vill att medarbetarna ska våga ta upp svåra frågor på personalmötet. Lärarens artikel kan börja med ”Vilken del ska jag gå igenom igen?” och vd:ns med ”Vad undviker vi att prata om?”',
          'Samma sak gäller en HR-chef som vill ha ärligare feedback eller en facilitator som vill få liv i en workshop. Generate utgår från underlaget och från gemensam kunskap om produkten och målgruppen, så att varje utkast börjar hos rätt läsare.',
        ],
        scene: {
          key: 'example',
          alt: 'Två artikelidéer om anonyma frågor, en för lärare och en för vd:ar.',
        },
      },
      {
        title: 'Tre vägar in. *Ett sätt att publicera.*',
        body: [
          'Samma innehåll går att nå på tre sätt. En redaktör öppnar det i Content Studio. En marknadsförare ger Generate ett underlag och får ett utkast tillbaka. Eller så ber någon en AI-agent i Claude Cowork, som arbetar mot Content Studio via en MCP-koppling.',
          'Alla tre använder samma innehållsmodell, komponenter och kontroller, och allt publiceras på samma sätt. Var och en kan välja det arbetssätt som passar uppgiften, och vi underhåller ett system i stället för tre.',
          'Kopplingen till Claude Cowork är den nyaste av de tre och byggs fortfarande ut. Nästa steg är att fler i teamet börjar använda den.',
        ],
        scene: {
          key: 'interfaces',
          alt: 'Tre sätt att arbeta med samma innehåll: redigera i Content Studio, ge Generate ett underlag eller be en agent i Claude Cowork. Alla tre leder till ett innehållslager, en redaktörs godkännande och publicering.',
        },
      },
      {
        title: 'Alla kan börja. *Ändringen avgör granskningen.*',
        body: [
          'I det gamla arbetssättet skriver en marknadsförare ett underlag, en designer ritar, en utvecklare bygger och flera personer granskar. Vi vill att mer av det samarbetet sker direkt i en fungerande version.',
          'Det kräver en stabil grund. Utvecklarna bygger fundamentet, de återanvändbara komponenterna och de automatiska kontrollerna. Inom de ramarna räcker det att en redaktör godkänner en innehållsändring, medan nya komponenter och ny logik fortfarande granskas av utvecklare.',
          'I dag godkänner en redaktör varje ändring. Nu bygger vi automatisk merge och publicering för ändringar som bara rör innehåll.',
        ],
        scene: {
          key: 'review',
          alt: 'Två vägar till den publicerade sajten. En innehållsändring går genom automatiska kontroller och en redaktörs godkännande; automatisk merge och publicering byggs nu. En kodändring går genom automatiska kontroller och granskning av utvecklare före deploy.',
        },
      },
      {
        title: 'Vad förändrades för teamet?',
        body: [
          'Teamet kan nu gå från SEO-analys till ett redigerbart utkast i sitt eget CMS. Samma underlag ger redaktören en konkret fråga att granska texten mot. Hjälper den här artikeln verkligen läraren att få den första frågan i en tyst föreläsningssal?',
          'Nästa steg är att bygga Insights. Målet är att se vilka artiklar som leder till registreringar och använda det när teamet väljer vad som ska uppdateras eller skrivas härnäst.',
        ],
        scene: {
          key: 'insights',
          alt: 'En loop med fyra moduler. Signals, Generate och Content Studio är i bruk. Insights är planerat: där ska utfallet från publicerade artiklar återkopplas till nästa ämnesval.',
        },
      },
      {
        title: 'Vad som är byggt. *Vad som kommer sedan.*',
        body: [
          'The Growthship byggs i faser, och varje fas ska visa sitt värde innan nästa börjar.',
          'Målet på sikt är en sluten loop. Varje initiativ ska gå att spåra tillbaka till signalen och hypotesen bakom det, och resultatet ska påverka nästa beslut, oavsett om det blev bra eller dåligt.',
          'Vi kommer att bedöma det på tre saker: affärsnytta, hur snabbt arbete går från signal till publicerat och hur fort teamet lär sig. Det är för tidigt att sätta siffror på det, så det här caset innehåller inga.',
        ],
        scene: {
          key: 'roadmap',
          alt: 'Sju faser. Den nya webbgrunden är klar. Content Studio, Generate och Signals är i bruk. Publicering utan utvecklare byggs nu. Insights är planerat. Lifecycle och den slutna loopen är visionen på längre sikt.',
        },
      },
    ],
    cta: {
      heading: 'Var fastnar ert innehållsarbete?',
      button: 'Boka ett samtal',
      service: { label: 'Läs om AI GTM-system', href: '/sv/ai-gtm-system/' },
    },
    seo: {
      title: 'Mentimeters AI-plattform för growth | The Growthship | Greow',
      description: 'Så ersatte vi Contentful med ett eget CMS på Mentimeter. The Growthship kopplar ihop SEO, AI-utkast och redaktionell granskning i ett flöde.',
    },
    heroImage: {
      src: '/images/mentimeter/og-mentimeter-sv.jpg',
      alt: 'The Growthship hos Mentimeter, från Signals via Generate till Content Studio.',
    },
  },
}
