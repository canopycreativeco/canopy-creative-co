'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { setConsent, useConsent, useCookieSettingsOpen } from '@/lib/consent'

/* Shows until the visitor picks Accept or Decline, and again from "Cookie settings" in the
   footer or on a locked video. Decline is as easy to reach as Accept, on purpose. */

const button =
  'flex-1 text-[14px] font-semibold tracking-[0.03em] px-6 py-[11px] rounded-full border-[1.5px] cursor-pointer transition-colors duration-200'

export default function CookieBanner() {
  const consent = useConsent()
  const reopened = useCookieSettingsOpen()
  const ref = useRef(null)

  // Only when someone asked for it, so the banner never takes focus on page load.
  useEffect(() => {
    if (reopened) ref.current?.focus()
  }, [reopened])

  if (consent !== 'undecided' && !reopened) return null

  return (
    <section
      ref={ref}
      tabIndex={-1}
      aria-label="Cookie settings"
      className="fixed left-6 bottom-6 z-[230] w-[400px] max-w-[calc(100vw-2rem)] bg-cream border border-brown/15 rounded-[14px] shadow-[0_18px_50px_rgba(59,30,8,0.28)] px-6 py-5 outline-none focus-visible:ring-2 focus-visible:ring-orange max-md:left-4 max-md:bottom-4 print:hidden"
    >
      <p className="text-[14px] text-brown/85 leading-[1.6] mb-4">
        We use Google Analytics to see which pages people visit, and YouTube to play our
        videos. Both can set cookies, so neither one loads unless you accept.{' '}
        <Link href="/legal#privacy" className="text-orange font-semibold underline underline-offset-[3px]">
          Privacy policy
        </Link>
      </p>
      <div className="flex gap-3">
        <button
          type="button"
          onClick={() => setConsent('declined')}
          className={`${button} border-brown text-brown hover:bg-brown/5`}
        >
          Decline
        </button>
        <button
          type="button"
          onClick={() => setConsent('accepted')}
          className={`${button} border-orange bg-orange text-cream hover:bg-[#b04400] hover:border-[#b04400]`}
        >
          Accept
        </button>
      </div>
    </section>
  )
}
