import Image from 'next/image'
import Link from 'next/link'
import { IconLedger, IconFinance, IconSystems, IconQuestion, IconCalendar } from '@/components/Icons'
import QuoteCard from '@/components/QuoteCard'
import QuoteRow from '@/components/QuoteRow'
import StickyCta from '@/components/StickyCta'
import PlusMinus from '@/components/PlusMinus'
import { BACK_OFFICE_QUOTES, QUOTES } from '@/lib/testimonials'
import { pageMetadata } from '@/lib/metadata'

export const metadata = pageMetadata({
  title: 'The Back Office',
  description:
    'The Back Office is finance and operations for creative businesses, from the monthly books to the CFO conversations. You choose what to hand off, and our team does the work.',
  ogDescription:
    'Finance and operations for creative businesses, from the monthly books to the CFO conversations. You choose what to hand off, and our team does the work.',
  path: '/the-back-office',
  ownImage: true,
  imageAlt: 'The Back Office, finance and operations for creative businesses, from Canopy Creative Co',
})

/* Copy: Website Update Brief, December 3, 2026, Part 2. Claims softened per Dave (Dec 3). */

const btnPrimary =
  'inline-block min-h-[48px] bg-orange text-cream text-[14px] font-semibold tracking-[0.04em] px-8 py-[15px] rounded-full no-underline transition-all duration-200 hover:bg-[#b04400] hover:-translate-y-px text-center max-md:block max-md:w-full'

const eyebrow = 'text-[12px] font-bold tracking-[0.18em] uppercase text-orange mb-4'
const h2Size = { fontSize: 'clamp(26px, 3.5vw, 38px)' }

/* Tan panel on a cream section, with a heavy orange edge. */
const band =
  'max-w-[1080px] mx-auto bg-cream-dark rounded-[6px] border-2 border-orange px-10 py-10 shadow-[0_6px_26px_rgba(59,30,8,0.10)] max-md:px-6'

/* What owners hand us. Formal name small above the friendly heading. Same three groups
   as the client intake form (Foundation, Advisory, Operations & Systems). */
const MENU = [
  {
    label: 'Foundation',
    title: 'The books',
    Icon: IconLedger,
    items: [
      'Keep my books current and my sales tax filed.',
      'Run payroll so I don’t have to chase it.',
      'Get my 1099s out on time.',
    ],
  },
  {
    label: 'Advisory',
    title: 'The numbers',
    Icon: IconFinance,
    items: [
      'Tell me how much of my bank balance is already spoken for.',
      'Can I afford to hire, and how long could I carry them through a slow stretch?',
      'Is my markup covering freight, delivery and everything in between?',
      'Help me plan next year before it starts.',
      'Explain the why, in plain English.',
    ],
  },
  {
    label: 'Operations & Systems',
    title: 'The systems',
    Icon: IconSystems,
    items: [
      'Find the right software and set it up.',
      'Place and track our orders.',
      'Build the process now so it holds when we’re twice as busy.',
      'Help me launch the business right from day one.',
    ],
  },
]

const GAPS = [
  {
    title: 'The skill gap.',
    body: 'Finance isn’t your strength, and it doesn’t have to be. You’re a creative. Hand the numbers to people who love them.',
    Icon: IconQuestion,
  },
  {
    title: 'The growth gap.',
    body: 'You can do it yourself. But every hour on the books is an hour you’re not spending on the work that makes you money.',
    Icon: IconCalendar,
  },
]

const PARTNER_POINTS = [
  {
    title: 'You stay in the driver’s seat.',
    body: 'Pick what we handle and set a monthly budget. Change it anytime.',
  },
  {
    title: 'No surprise invoices. Ever.',
    body: 'When we’re close to your budget, we check in with what’s done and what’s left. You decide what comes next.',
  },
  {
    title: 'Built to grow with you.',
    body: 'We set the structure up now, so a busy season doesn’t catch you wishing you’d done it when you were smaller.',
  },
  {
    title: 'Any platform.',
    body: 'QuickBooks, Studio Designer, Design Manager, Programa and the tools around them.',
  },
]

/* Intuit certifications held by the team, shown in this order. */
const BADGES = [
  { src: '/images/badges/intuit-quickbooks-level-2.png', alt: 'Intuit QuickBooks Online Certification, Level 2' },
  { src: '/images/badges/intuit-bookkeeping.png', alt: 'Intuit Bookkeeping Certification' },
  { src: '/images/badges/intuit-quickbooks-workforce.png', alt: 'QuickBooks Workforce Certification' },
]

const HOW_IT_STARTS = [
  {
    title: 'A conversation.',
    body: 'Thirty minutes on how the business runs and what is eating the week.',
  },
  {
    title: 'Pick where to start.',
    body: 'Chosen together, priced up front.',
  },
  {
    title: 'We do the work.',
    body: 'You get your back office handled, and we stay in touch as it runs.',
  },
]

export default function TheBackOfficePage() {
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
              The Back Office
            </p>
            <h1
              className="font-serif font-bold text-cream leading-[1.15] tracking-[-0.01em] mb-6"
              style={{ fontSize: 'clamp(32px, 4.2vw, 50px)' }}
            >
              Keep the work only you can do. <em className="text-orange italic">Hand</em> us the rest.
            </h1>
            <p className="text-[17px] font-light leading-[1.75] max-w-[560px]" style={{ color: 'rgba(253,246,236,0.72)' }}>
              Finance and operations for creative businesses, from the monthly books to the CFO
              conversations. You choose what to hand off and how much. Our team does the work, and
              you get your hours back for the part of the business that grows it.
            </p>
            <Link id="bo-hero-cta" href="/contact" className={`${btnPrimary} mt-7`}>
              Start a conversation
            </Link>
          </div>

          {/* The three parts of the service, as a quiet visual beside the headline. */}
          <ul className="list-none m-0 p-0 flex flex-col gap-3 max-md:hidden" aria-label="The three parts of The Back Office">
            {MENU.map(({ title, label, Icon }) => (
              <li
                key={title}
                className="flex items-center gap-4 rounded-[8px] border border-cream/15 bg-cream/5 px-5 py-4"
              >
                <span className="shrink-0 w-11 h-11 rounded-full bg-orange text-cream flex items-center justify-center">
                  <Icon size={22} />
                </span>
                <span>
                  <span className="block text-[10.5px] font-semibold tracking-[0.18em] uppercase text-orange">{label}</span>
                  <span className="block font-serif text-[19px] font-bold text-cream">{title}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── THE PROBLEM ── every owner starts out doing everything */}
      <section className="bg-cream py-[90px] px-[60px] max-md:py-[60px] max-md:px-6">
        <div className="max-w-[1080px] mx-auto">
          <h2 className="font-serif font-bold text-brown leading-[1.25] tracking-[-0.01em] mb-5" style={h2Size}>
            Every owner starts out doing <em className="text-orange italic">everything.</em>
          </h2>
          <p className="text-[17px] text-brown/80 leading-[1.8] mb-10 max-w-[62ch]">
            You opened the doors and did it all yourself. That&rsquo;s how every business starts.
            Then one of two things happens. You get tired, or you get smart about where your hours go.
          </p>
          <div className="grid grid-cols-2 gap-6 max-md:grid-cols-1">
            {GAPS.map(({ title, body, Icon }) => (
              <div
                key={title}
                className="bg-[#FFFCF6] rounded-[8px] border border-brown/10 px-7 py-7 shadow-[0_2px_12px_rgba(59,30,8,0.05)] flex gap-5 items-start"
              >
                <span className="shrink-0 w-12 h-12 rounded-full bg-orange text-cream flex items-center justify-center">
                  <Icon size={24} />
                </span>
                <div>
                  <h3 className="font-serif text-[20px] font-bold text-brown mb-2">{title}</h3>
                  <p className="text-[15.5px] text-brown/80 leading-[1.7]">{body}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Handing it off pays for itself. Softened wording, Dave's call Dec 3, 2026. */}
          <div className="mt-8 rounded-[8px] bg-brown px-9 py-8 max-md:px-6 relative overflow-hidden">
            <div
              className="absolute inset-0 pointer-events-none"
              aria-hidden="true"
              style={{ background: 'radial-gradient(ellipse 60% 90% at 100% 0%, rgba(204,78,0,0.22) 0%, transparent 60%)' }}
            />
            <h3 className="relative font-serif text-[24px] font-bold text-cream mb-3 max-md:text-[21px]">
              Handing it off should pay for <em className="text-orange italic">itself.</em>
            </h3>
            <p className="relative text-[16px] font-light leading-[1.8] max-w-[64ch]" style={{ color: 'rgba(253,246,236,0.78)' }}>
              The hours you get back go into the work that grows your business. That&rsquo;s how
              handing it off is built to earn back what it costs, and to help you grow faster than
              doing it all yourself.
            </p>
          </div>
        </div>
      </section>

      {/* ── WHAT OWNERS HAND US ── */}
      <section className="bg-cream pb-[70px] px-[60px] max-md:pb-[50px] max-md:px-6">
        <div className={band}>
          <p className={eyebrow}>What owners hand us</p>
          <h2
            className="font-serif font-bold text-brown leading-[1.25] mb-4"
            style={{ fontSize: 'clamp(24px, 3vw, 32px)' }}
          >
            Most owners come for the books. They stay for the <em className="text-orange italic">partner.</em>
          </h2>
          <p className="text-[15.5px] text-brown/85 leading-[1.8] mb-9 max-w-[70ch]">
            Bookkeeping keeps the books current. Accounting reads them. Advisory turns them into decisions.
          </p>

          {/* Each group opens in place (height animates, see globals.css). The first starts open. */}
          <div className="expand-list grid grid-cols-3 gap-6 mb-8 items-start max-md:grid-cols-1 max-md:gap-4">
            {MENU.map(({ label, title, Icon, items }, i) => (
              <details
                key={title}
                open={i === 0}
                className="expand bg-[#FFFCF6] rounded-[8px] border border-brown/10 px-6 py-5 shadow-[0_1px_6px_rgba(59,30,8,0.04)] hover:border-orange/40"
              >
                <summary className="cursor-pointer list-none flex items-center gap-4 [&::-webkit-details-marker]:hidden">
                  <span className="shrink-0 w-10 h-10 rounded-full bg-orange text-cream flex items-center justify-center">
                    <Icon size={20} />
                  </span>
                  <span className="flex-1">
                    <span className="block text-[10.5px] font-bold tracking-[0.18em] uppercase text-orange">{label}</span>
                    <span className="block font-serif text-[20px] font-bold text-brown leading-[1.2]">{title}</span>
                  </span>
                  <PlusMinus />
                </summary>
                <ul className="list-none m-0 p-0 mt-4">
                  {items.map((item) => (
                    <li
                      key={item}
                      className="text-[14.5px] font-medium text-brown/85 py-[8px] border-b border-brown/10 flex items-start gap-[11px] first:border-t first:border-brown/10"
                    >
                      <span className="w-[5px] h-[5px] rounded-full bg-orange shrink-0 mt-[8px]" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </details>
            ))}
          </div>

          <p className="font-serif text-[18px] text-brown">
            Pick one, or pick a few. You choose what we take on and how much.
          </p>
        </div>
      </section>

      {/* ── A PARTNER YOU CAN CALL ── */}
      <section className="bg-brown py-[90px] px-[60px] relative overflow-hidden max-md:py-[64px] max-md:px-6">
        <div
          className="absolute inset-0 pointer-events-none"
          aria-hidden="true"
          style={{ background: 'radial-gradient(ellipse 60% 70% at 15% 20%, rgba(204,78,0,0.14) 0%, transparent 60%)' }}
        />
        <div className="relative max-w-[1080px] mx-auto">
          <h2 className="font-serif font-bold text-cream leading-[1.25] mb-5" style={h2Size}>
            A partner you can <em className="text-orange italic">call.</em>{' '}
            {/* Second line kept whole on wider screens. Phones wrap it naturally. */}
            <span className="md:block md:whitespace-nowrap">Not a contractor you have to chase.</span>
          </h2>
          <p className="text-[17px] font-light leading-[1.8] mb-12 max-w-[64ch]" style={{ color: 'rgba(253,246,236,0.75)' }}>
            The CFO conversations, without the full-time hire. We pick up the phone, explain the why,
            and tell you what&rsquo;s done, what&rsquo;s next, and what we need. You shouldn&rsquo;t
            have to follow up with the people you pay to take things off your plate.
          </p>
          <div className="grid grid-cols-4 gap-6 max-lg:grid-cols-2 max-md:grid-cols-1">
            {PARTNER_POINTS.map(({ title, body }) => (
              <div key={title} className="shine relative overflow-hidden rounded-[8px] border border-cream/15 border-t-2 border-t-orange bg-cream/5 px-6 py-6 transition-[translate,background-color,border-color] duration-200 ease-out hover:-translate-y-1 hover:bg-cream/10 hover:border-cream/30">
                <h3 className="font-serif text-[18px] font-bold text-cream mb-2">{title}</h3>
                <p className="text-[14.5px] leading-[1.7]" style={{ color: 'rgba(253,246,236,0.72)' }}>{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHAT CLIENTS SAY ── quote words are verbatim, see lib/testimonials.js */}
      <section className="bg-cream py-[80px] px-[60px] max-md:py-[56px] max-md:px-6">
        <div className="max-w-[1080px] mx-auto">
          <p className={eyebrow}>What clients say</p>
          <h2 className="font-serif font-bold text-brown leading-[1.25] mb-10" style={h2Size}>
            In their own <em className="text-orange italic">words.</em>
          </h2>
          <QuoteRow quotes={BACK_OFFICE_QUOTES} />
        </div>
      </section>

      {/* ── HOW IT STARTS ── */}
      <section className="bg-cream-dark py-[80px] px-[60px] max-md:py-[56px] max-md:px-6">
        <div className="max-w-[1080px] mx-auto">
          <p className={eyebrow}>How it starts</p>
          <h2 className="font-serif font-bold text-brown leading-[1.25] mb-10" style={h2Size}>
            Three steps, starting with a <em className="text-orange italic">conversation.</em>
          </h2>
          <div className="grid grid-cols-3 gap-8 max-md:grid-cols-1 max-md:gap-6">
            {HOW_IT_STARTS.map(({ title, body }, i) => (
              <div key={title} className="flex gap-4 items-start">
                <span className="font-serif font-bold text-orange text-[24px] leading-[1.2] shrink-0">{i + 1}.</span>
                <div>
                  <h3 className="font-serif text-[19px] font-bold text-brown mb-1">{title}</h3>
                  <p className="text-[15px] text-brown/75 leading-[1.7]">{body}</p>
                </div>
              </div>
            ))}
          </div>

          {/* The "more at peace" quote, right above the close. */}
          <div className="max-w-[720px] mx-auto mt-16">
            <QuoteCard {...QUOTES.morePeace} className="!px-9 !py-8 [&_p]:!text-[21px]" />
          </div>
        </div>
      </section>

      {/* ── CREDENTIALS ── badges are not links */}
      <section className="bg-cream py-[70px] px-[60px] max-md:py-[50px] max-md:px-6">
        <div className="max-w-[1080px] mx-auto text-center">
          <p className="text-[15.5px] text-brown/85 leading-[1.8] max-w-[62ch] mx-auto mb-7">
            Your books are in certified hands. Our team holds Intuit certifications in QuickBooks
            Online, Bookkeeping, and QuickBooks Workforce.
          </p>
          <ul className="list-none m-0 p-0 max-w-[600px] mx-auto flex flex-wrap justify-center gap-x-12 gap-y-6 max-md:gap-x-8">
            {BADGES.map(({ src, alt }) => (
              <li key={src}>
                <Image src={src} alt={alt} width={160} height={160} className="block w-[160px] h-auto max-md:w-[124px]" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── CLOSE ── */}
      <section className="bg-orange py-[76px] px-[60px] text-center relative overflow-hidden max-md:px-6">
        <div
          className="absolute inset-0 pointer-events-none"
          aria-hidden="true"
          style={{ background: 'radial-gradient(ellipse 60% 100% at 50% 0%, rgba(255,255,255,0.08) 0%, transparent 60%)' }}
        />
        <div className="relative max-w-[620px] mx-auto">
          <h2
            className="font-serif font-bold text-cream leading-[1.2] mb-4"
            style={{ fontSize: 'clamp(28px, 4vw, 44px)' }}
          >
            Less noise. That&rsquo;s the <em className="italic text-[#FFEB99]">job.</em>
          </h2>
          <p className="text-[17px] font-light leading-[1.7] mb-9 text-balance" style={{ color: 'rgba(255,225,196,0.95)' }}>
            Thirty minutes on how your business runs today, and whether this is the right fit.
          </p>
          <Link
            id="bo-close-cta"
            href="/contact"
            className="inline-block min-h-[48px] bg-brown text-[#FFEB99] text-[14px] font-bold tracking-[0.04em] px-9 py-[16px] rounded-full no-underline transition-all duration-200 hover:bg-brown-dark hover:-translate-y-px max-md:block max-md:w-full"
          >
            Start a conversation
          </Link>
        </div>
      </section>

      <StickyCta heroId="bo-hero-cta" closeId="bo-close-cta" />
    </>
  )
}
