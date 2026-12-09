import Link from 'next/link'
import { CANOPY_CHECKOUT_URL } from '@/lib/site'
import { IconSprout, IconCalendar, IconChecklist } from '@/components/Icons'
import { SESSION_PROMISE, currentSession } from '@/lib/session'
import CurrentWatchCard from '@/components/CurrentWatchCard'
import SessionPlayer from '@/components/SessionPlayer'
import SessionSignupForm from '@/components/SessionSignupForm'
import { CANOPY_FAQS as FAQS } from '@/lib/faqs'
import FaqList from '@/components/FaqList'
import QuoteCard from '@/components/QuoteCard'
import { TEACHING_QUOTES } from '@/lib/testimonials'
import { pageMetadata } from '@/lib/metadata'

export const metadata = pageMetadata({
  title: 'The Canopy',
  description:
    'The Canopy is one membership with everything inside: the foundations course, a new session every month, and a growing library of skills and prompts built for real operators.',
  ogDescription:
    'One membership with everything inside: the foundations course, a new session every month, and a growing library of skills and prompts built for real operators.',
  path: '/the-canopy',
  ownImage: true,
  imageAlt: 'The Canopy, one membership with everything inside, from Canopy Creative Co',
})

/* The Canopy intro video. Permanent, unlisted on YouTube, and separate from the monthly
   session in lib/session.js. */
const INTRO_VIDEO_ID = 'L-Hegsxc3VM'

const btnPrimary =
  'inline-block min-h-[48px] bg-orange text-cream text-[14px] font-semibold tracking-[0.04em] px-8 py-[15px] rounded-full no-underline transition-all duration-200 hover:bg-[#b04400] hover:-translate-y-px text-center max-md:block max-md:w-full'

/* Tan panel on a cream section, with a heavy orange edge. Same object as the menu panel
   on The Back Office page, so the two doors read as siblings. */
const band =
  'max-w-[1080px] mx-auto bg-cream-dark rounded-[6px] border-2 border-orange px-10 py-10 shadow-[0_6px_26px_rgba(59,30,8,0.10)] max-md:px-6'

/* The three parts of the membership. Same order everywhere on the site. */
const INSIDE = [
  {
    title: 'The Roots',
    Icon: IconSprout,
    items: [
      'The foundations track, where you start',
      'The video course',
      'The prompt cheat sheet',
      'The starter workspaces',
    ],
  },
  {
    title: 'The monthly session',
    Icon: IconCalendar,
    items: [
      'A new session every month, pre-recorded',
      'The replay, the starter prompt and the use cases',
      'The session’s tools, in The Tool Shed',
      'The Session Library: every past session, including the ones released before you joined',
      'Questions anytime: post a question in The Canopy and get answers from our team',
    ],
  },
  {
    title: 'The Tool Shed',
    Icon: IconChecklist,
    items: [
      'The full library of finished skills and prompts, 25+ tools so far',
      'New skills and prompts added regularly',
      'Everything from day one',
    ],
  },
]

const SESSIONS = [
  {
    date: 'Aug 19',
    aired: true,
    title: 'Profit Levers: am I charging enough',
    blurb: 'Design fee, hourly, markup, or the mix. Pricing that pays you properly without scaring clients away.',
  },
  { date: 'Sep 2', aired: true, title: "Where's my stuff: the order and PO tracker", blurb: 'Every order, every vendor, one view, so the answer is one search away.' },
  { date: 'Sep 16', aired: true, title: 'Project pulse: budget, status, and the client update', blurb: 'The Monday update, drafted before Monday.' },
  { date: 'Sep 30', aired: true, title: 'The proposal and follow-up builder', blurb: 'From call notes to a proposal that goes out the same week, plus the follow-ups that keep a warm lead from going quiet.' },
  { date: 'Oct 14', aired: true, title: 'The money coach', blurb: 'The other half of Profit Levers: where the money goes each month, and which costs are worth a second look.' },
  { date: 'Nov 18', aired: true, title: 'Projects: Your business, built in', blurb: 'Teach AI how your business runs once, in one Project, so you and your team stop explaining it from scratch.' },
  { date: 'Dec 16', aired: false, title: 'How you work, on one page', blurb: 'How you decide, hand off and get stuck, written down once, so your Project and your team work the way you do.' },
]

function PriceCard() {
  return (
    <div className="bg-[#FFFCF6] rounded-[10px] px-7 py-6 shadow-[0_16px_40px_rgba(0,0,0,0.18)] border border-brown/10">
      <p className="text-[10.5px] font-semibold tracking-[0.16em] uppercase text-muted mb-2">
        The membership
      </p>
      <p className="font-serif text-[24px] font-bold text-brown mb-2">The Canopy</p>
      <p className="text-[30px] font-semibold text-brown leading-[1.2]">
        $497 <span className="text-[15px] font-normal text-brown/60">a year</span>
      </p>
      <p className="text-[17px] font-medium text-brown/80 mt-1">
        or $65 <span className="text-[14px] font-normal text-brown/60">a month</span>
      </p>
      <p className="text-[13.5px] text-brown/80 bg-cream-dark rounded-[6px] px-3 py-2 mt-3 mb-4">
        Annual saves $283 a year compared to monthly. Pick either at checkout.
      </p>
      <a href={CANOPY_CHECKOUT_URL} target="_blank" rel="noopener" className={`${btnPrimary} block w-full`}>
        Join The Canopy
      </a>
      {/* The one-line renewal notice. Auto-renewal has to be stated near the purchase
          button, the long version lives in the Terms. */}
      <p className="text-[12.5px] leading-[1.55] text-brown/60 mt-3">
        Auto-renews until you cancel. Details in the{' '}
        <Link href="/legal#terms" className="underline underline-offset-[2px] hover:text-brown">
          Terms
        </Link>
        .
      </p>
    </div>
  )
}

export default function TheCanopyPage() {
  return (
    <>
      {/* ── HERO ── */}
      <section className="bg-brown pt-[120px] pb-[72px] px-[60px] relative overflow-hidden max-md:px-6 max-md:pt-[100px] max-md:pb-[56px]">
        <div
          className="absolute inset-0 pointer-events-none"
          aria-hidden="true"
          style={{
            background:
              'radial-gradient(ellipse 70% 60% at 80% 20%, rgba(204,78,0,0.18) 0%, transparent 60%)',
          }}
        />
        <div className="relative max-w-[1080px] mx-auto grid grid-cols-[1.3fr_1fr] gap-12 items-center max-md:grid-cols-1">
          <div>
            <p className="text-[12px] font-semibold tracking-[0.24em] uppercase text-orange mb-6">
              Learn it with us
            </p>
            <h1
              className="font-serif font-bold text-cream leading-[1.15] tracking-[-0.01em] mb-6"
              style={{ fontSize: 'clamp(32px, 4.2vw, 50px)' }}
            >
              Everything we teach, in one <em className="text-orange italic">place.</em>
            </h1>
            <p className="font-serif text-[19px] leading-[1.6] text-cream/90 max-w-[520px] mb-4">
              Become your own AI architect: the person who decides how AI fits into the way you
              already work.
            </p>
            <p className="text-[17px] font-light leading-[1.75] max-w-[520px]" style={{ color: 'rgba(253,246,236,0.72)' }}>
              Each new session is free to watch until the next one drops. The membership is
              everything else.
            </p>

            {/* The three parts of the membership, as a quiet visual beside the price. */}
            <ul className="list-none m-0 p-0 mt-8 flex flex-wrap gap-3" aria-label="The three parts of The Canopy">
              {INSIDE.map(({ title, Icon }) => (
                <li
                  key={title}
                  className="flex items-center gap-3 rounded-[8px] border border-cream/15 bg-cream/5 pl-3 pr-5 py-3"
                >
                  <span className="shrink-0 w-10 h-10 rounded-full bg-orange text-cream flex items-center justify-center">
                    <Icon size={20} />
                  </span>
                  <span className="font-serif text-[17px] font-bold text-cream whitespace-nowrap">{title}</span>
                </li>
              ))}
            </ul>
          </div>
          <PriceCard />
        </div>
      </section>

      {/* ── INTRO VIDEO ──
          Straight after the hero: the hero says what The Canopy is and what it costs, the
          video shows it, then What's inside gives the detail. Thumbnail first, the player
          only loads on click. */}
      <section className="bg-cream pt-[70px] px-[60px] max-md:pt-[50px] max-md:px-6">
        <div className="max-w-[880px] mx-auto">
          <p className="text-[12px] font-bold tracking-[0.18em] uppercase text-orange mb-4">
            Meet The Canopy
          </p>
          <SessionPlayer
            videoId={INTRO_VIDEO_ID}
            title="Meet The Canopy, from Canopy Creative Co"
            clickToLoad
            playerId="canopy-intro-player"
            endEyebrow="That&rsquo;s The Canopy"
            endHeadline={
              <>
                One membership, everything <em className="text-orange italic">inside.</em>
              </>
            }
          />
        </div>
      </section>

      {/* ── WHAT'S INSIDE ── */}
      <section className="bg-cream py-[70px] px-[60px] max-md:py-[50px] max-md:px-6">
        <div className={band}>
          <p className="text-[12px] font-bold tracking-[0.18em] uppercase text-orange mb-4">
            What&rsquo;s inside
          </p>
          <h2
            className="font-serif font-bold text-brown leading-[1.25] mb-4"
            style={{ fontSize: 'clamp(24px, 3vw, 32px)' }}
          >
            Everything inside, from <em className="text-orange italic">day one.</em>
          </h2>
          {/* The approved positioning line. Word for word, do not edit. */}
          <p className="text-[17px] text-brown leading-[1.75] mb-4">
            Inside The Canopy, we go deeper than one-off prompts. We build AI systems with you,
            wired into how your business runs, so the repeat work stops landing on your desk and
            you get back to the work only you can do.
          </p>
          {/* Dave's own line, first person on purpose. Brief Dec 3, 2026. */}
          <p className="font-serif italic text-[16.5px] text-brown/85 leading-[1.7] mb-4 max-w-[70ch] border-l-[3px] border-orange pl-4">
            &ldquo;I didn&rsquo;t come to AI with a technical background. I broke what the experts
            teach into what works in a real week.&rdquo;{' '}
            <span className="not-italic font-sans text-[13px] text-brown/55 whitespace-nowrap">Dave Altshul, Founder</span>
          </p>
          <p className="text-[15.5px] text-brown/85 leading-[1.8] mb-9 max-w-[70ch]">
            Join in month one or month nine and you get all of it, for as long as your membership
            is active.
          </p>

          <div className="grid grid-cols-3 gap-8 mb-10 max-md:grid-cols-1 max-md:gap-7">
            {INSIDE.map(({ title, Icon, items }) => (
              <div key={title}>
                <h3 className="flex items-center gap-3 text-[12px] font-bold tracking-[0.18em] uppercase text-orange mb-3">
                  <span className="shrink-0 w-9 h-9 rounded-full bg-orange text-cream flex items-center justify-center">
                    <Icon size={18} />
                  </span>
                  {title}
                </h3>
                <ul className="list-none m-0 p-0">
                  {items.map((item) => (
                    <li
                      key={item}
                      className="text-[14.5px] font-medium text-brown/85 py-[7px] border-b border-brown/10 flex items-start gap-[11px] first:border-t first:border-brown/10"
                    >
                      <span className="w-[5px] h-[5px] rounded-full bg-orange shrink-0 mt-[8px]" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* See one first. The watch tile follows lib/session.js on its own, with the
              optional email signup under it. */}
          <div className="border-t border-brown/15 pt-8">
            <p className="text-[12px] font-bold tracking-[0.18em] uppercase text-orange mb-2">
              See one first
            </p>
            <p className="text-[15.5px] text-brown/85 leading-[1.7] mb-6">
              {SESSION_PROMISE} Each one takes one piece at a time, easy to set up at work or at
              home, without the overwhelm.
            </p>
            <CurrentWatchCard initialSession={currentSession()} />
            <div className="mt-8 max-w-[560px]">
              <p className="text-[15px] text-brown/80 leading-[1.7] mb-4">
                Want next month&rsquo;s session in your inbox?
              </p>
              <SessionSignupForm />
            </div>
          </div>
        </div>
      </section>

      {/* ── IN THE LIBRARY ── */}
      <section className="bg-cream-dark py-[70px] px-[60px] max-md:py-[50px] max-md:px-6">
        <div className="max-w-[880px] mx-auto">
          <p className="text-[12px] font-semibold tracking-[0.22em] uppercase text-orange/85 mb-5">
            In the library
          </p>
          <h2
            className="font-serif font-bold text-brown leading-[1.25] mb-10"
            style={{ fontSize: 'clamp(26px, 3.5vw, 38px)' }}
          >
            Every session so far, <em className="text-orange italic">yours</em> from day one.
          </h2>
          <div className="border-t border-brown/15">
            {SESSIONS.map(({ date, title, blurb, aired }) => (
              <div
                key={date}
                className="grid grid-cols-[110px_1fr] gap-5 py-[18px] border-b border-brown/15 items-baseline max-md:grid-cols-1 max-md:gap-1"
              >
                <div>
                  <p className="text-[12.5px] font-bold tracking-[0.08em] uppercase text-orange">{date}</p>
                  <p className="text-[12px] text-brown/50 mt-[2px]">{aired ? 'Aired' : 'Next up'}</p>
                </div>
                <div>
                  <p className="font-serif text-[18.5px] font-bold text-brown">{title}</p>
                  <p className="text-[13.5px] text-brown/70 leading-[1.6] mt-1">{blurb}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Proof section. Approved copy, do not edit the quotes. */}
      <section className="bg-cream py-[70px] px-[60px] max-md:py-[50px] max-md:px-6">
        <div className="max-w-[880px] mx-auto">
          <h2
            className="font-serif font-bold text-brown leading-[1.25] mb-10"
            style={{ fontSize: 'clamp(26px, 3.5vw, 38px)' }}
          >
            Who we do this with
          </h2>
          <div className="grid grid-cols-2 gap-6 max-md:grid-cols-1">
            {TEACHING_QUOTES.map((q) => (
              <QuoteCard key={q.quote} {...q} />
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="bg-cream-dark py-[70px] px-[60px] max-md:py-[50px] max-md:px-6">
        <div className="max-w-[760px] mx-auto">
          <p className="text-[12px] font-semibold tracking-[0.22em] uppercase text-orange/85 mb-5">
            Questions, Answered
          </p>
          <h2
            className="font-serif font-bold text-brown leading-[1.25] mb-10"
            style={{ fontSize: 'clamp(26px, 3.5vw, 38px)' }}
          >
            Before you <em className="text-orange italic">join.</em>
          </h2>
          <FaqList items={FAQS} />
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section className="bg-orange py-[76px] px-[60px] text-center relative overflow-hidden max-md:px-6">
        <div
          className="absolute inset-0 pointer-events-none"
          aria-hidden="true"
          style={{ background: 'radial-gradient(ellipse 60% 100% at 50% 0%, rgba(255,255,255,0.08) 0%, transparent 60%)' }}
        />
        <div className="relative max-w-[620px] mx-auto">
          <h2
            className="font-serif font-bold text-cream leading-[1.2] mb-9"
            style={{ fontSize: 'clamp(28px, 4vw, 44px)' }}
          >
            One membership, everything <em className="italic text-[#FFEB99]">inside.</em>
          </h2>
          <a
            href={CANOPY_CHECKOUT_URL}
            target="_blank"
            rel="noopener"
            className="inline-block bg-brown text-[#FFEB99] text-[14px] font-bold tracking-[0.04em] px-9 py-[16px] rounded-full no-underline transition-all duration-200 hover:bg-brown-dark hover:-translate-y-px"
          >
            Join The Canopy
          </a>
        </div>
      </section>
    </>
  )
}
