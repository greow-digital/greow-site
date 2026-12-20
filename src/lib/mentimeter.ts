// ── Mentimeter: The Growthship ───────────────────────────────────────────────
// A shorter case format than CaseStudy in work.ts: no testimonial and no result
// figures, because none are claimed. `*phrase*` in a title marks the italic
// accent. Scene labels live with the illustrations (MentimeterScenes.tsx).

import type { Lang } from './work'

export type MentimeterScene = 'system' | 'example' | 'insights'

export interface MentimeterSection {
  title: string
  body: string[]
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
          'Publishing was the last step. The harder decisions came earlier. Which topic deserves a new article? Who is it for? What should that reader be able to do afterwards?',
          'I wanted those decisions to shape the draft. So we started with the blog and built the editorial workflow into the platform.',
        ],
      },
      {
        title: 'From a weekly signal *to a published post.*',
        body: [
          'Signals flags content opportunities each week. The team picks one and defines the audience and use case. Generate uses that brief to draft the post. An editor checks the facts, revises the copy and decides what goes live in Content Studio.',
          'The team can also work with Content Studio from Claude Cowork through an MCP connection.',
        ],
        scene: {
          key: 'system',
          alt: 'Signals, the audience and the use case shape the AI draft in Generate. Editors review and publish it in Content Studio.',
        },
      },
      {
        title: 'One search query. *Two different articles.*',
        body: [
          'Take anonymous Q&A. A lecturer wants to hear from students who rarely speak up. A CEO wants employees to ask difficult questions at an all-hands meeting. For the lecturer, the article might open with “Which part should I explain again?” For the CEO, “What are we avoiding talking about?”',
        ],
        scene: {
          key: 'example',
          alt: 'Example article ideas for a lecturer encouraging participation and a CEO inviting difficult questions.',
        },
      },
      {
        title: 'What changed for the team?',
        body: [
          'The team now has a repeatable way to turn an SEO opportunity into a draft inside its own CMS. The same brief guides the editor’s review. Would this article actually help a lecturer get that first question from a quiet room?',
          'Next, we plan to build Insights so the team can see which articles lead to sign-ups and use that evidence to choose what to update or write next.',
        ],
        scene: {
          key: 'insights',
          alt: 'Planned feedback loop from article performance in Insights to the next editorial decision.',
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
          'Publiceringen var sista steget. De svåra besluten kom tidigare. Vilka ämnen förtjänar en egen artikel? Vem skriver vi för? Vad ska läsaren kunna göra efteråt?',
          'Jag ville att de besluten skulle styra redan det första utkastet. Vi började med bloggen och byggde in det redaktionella arbetet i plattformen.',
        ],
      },
      {
        title: 'Från veckans förslag *till publicerad artikel.*',
        body: [
          'Varje vecka lyfter Signals fram nya ämnesförslag. Teamet väljer ett ämne och beskriver vem läsaren är och vad hen behöver hjälp med. Generate tar fram ett utkast. I Content Studio granskar en redaktör fakta, bearbetar texten och avgör vad som publiceras.',
          'Via en MCP-koppling kan teamet också arbeta med Content Studio direkt från Claude Cowork.',
        ],
        scene: {
          key: 'system',
          alt: 'Signals, målgrupp och användningsfall styr utkastet i Generate. Redaktören granskar och publicerar i Content Studio.',
        },
      },
      {
        title: 'En sökning. *Två olika artiklar.*',
        body: [
          'Ta anonyma frågor som exempel. En lärare vill få med studenter som sällan räcker upp handen. En vd vill att medarbetarna ska våga ta upp svåra frågor på personalmötet. Lärarens artikel kan börja med ”Vilken del ska jag gå igenom igen?” och vd:ns med ”Vad undviker vi att prata om?”',
        ],
        scene: {
          key: 'example',
          alt: 'Två artikelidéer om anonyma frågor, en för lärare och en för vd:ar.',
        },
      },
      {
        title: 'Vad förändrades för teamet?',
        body: [
          'Teamet kan nu gå från SEO-analys till ett redigerbart utkast i sitt eget CMS. Samma underlag ger redaktören en konkret fråga att granska texten mot. Hjälper den här artikeln verkligen läraren att få den första frågan i en tyst föreläsningssal?',
          'Nästa steg är Insights. Målet är att se vilka artiklar som leder till registreringar och använda det när teamet väljer vad som ska uppdateras eller skrivas härnäst.',
        ],
        scene: {
          key: 'insights',
          alt: 'Planerad återkoppling från publicerade artiklar via Insights till nästa ämnesval.',
        },
      },
    ],
    cta: {
      heading: 'Var fastnar ert innehållsarbete?',
      button: 'Boka ett samtal',
      service: { label: 'Läs om AI och GTM-system', href: '/sv/ai-gtm-system/' },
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
