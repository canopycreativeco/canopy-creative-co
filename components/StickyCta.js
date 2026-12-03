'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

/* Mobile only. A "Start a conversation" bar pinned to the bottom of the screen once the
   hero button has scrolled away, and tucked out of sight again when the closing button
   is on screen, so there is never more than one primary button in view. */
export default function StickyCta({ href = '/contact', label = 'Start a conversation', heroId, closeId }) {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const hero = document.getElementById(heroId)
    const close = document.getElementById(closeId)
    if (!hero || !close) return
    let heroVisible = true
    let closeVisible = false
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.target === hero) heroVisible = e.isIntersecting
        if (e.target === close) closeVisible = e.isIntersecting
      }
      const on = !heroVisible && !closeVisible
      setShow(on)
      const mobile = window.matchMedia('(max-width: 767px)').matches
      document.documentElement.style.setProperty('--sticky-cta-h', on && mobile ? '76px' : '0px')
    })
    io.observe(hero)
    io.observe(close)
    return () => {
      io.disconnect()
      document.documentElement.style.removeProperty('--sticky-cta-h')
    }
  }, [heroId, closeId])

  return (
    <div
      className={`md:hidden fixed left-0 right-0 bottom-0 z-[150] px-4 pt-3 pb-[max(12px,env(safe-area-inset-bottom))] bg-cream/95 backdrop-blur-[8px] border-t border-brown/10 transition-[translate,opacity] duration-200 ease-out ${
        show ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0 pointer-events-none'
      }`}
      aria-hidden={!show}
    >
      <Link
        href={href}
        tabIndex={show ? 0 : -1}
        className="block w-full min-h-[48px] bg-orange text-cream text-[15px] font-semibold tracking-[0.04em] px-6 py-[14px] rounded-full no-underline text-center"
      >
        {label}
      </Link>
    </div>
  )
}
