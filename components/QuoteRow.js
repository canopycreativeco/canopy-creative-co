'use client'

import { useEffect, useRef, useState } from 'react'
import QuoteCard from '@/components/QuoteCard'

/* A row of quote cards that scrolls sideways. Swipe on a phone, arrows on a desktop.
   No autoplay, so nobody loses a quote mid-read.

   Rubber band (brief Part 5, item 6): dragging past the first or last card on a touch
   screen stretches the row a little, with resistance, then springs back. This is the
   only place on the site with that effect. */

const arrowBtn =
  'w-12 h-12 rounded-full border-[1.5px] border-orange text-orange bg-[#FFFCF6] flex items-center justify-center transition-colors duration-150 hover:bg-orange hover:text-cream disabled:opacity-30 disabled:pointer-events-none'

export default function QuoteRow({ quotes }) {
  const scroller = useRef(null)
  const track = useRef(null)
  const [atStart, setAtStart] = useState(true)
  const [atEnd, setAtEnd] = useState(false)

  function updateEnds() {
    const el = scroller.current
    if (!el) return
    setAtStart(el.scrollLeft <= 4)
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 4)
  }

  useEffect(() => {
    updateEnds()
    const el = scroller.current
    if (!el) return
    el.addEventListener('scroll', updateEnds, { passive: true })
    window.addEventListener('resize', updateEnds)

    // Rubber band, touch only, and only when motion is welcome.
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let startX = 0
    let startY = 0
    let pull = 0
    function onStart(e) {
      startX = e.touches[0].clientX
      startY = e.touches[0].clientY
      pull = 0
      track.current.style.transition = 'none'
    }
    function onMove(e) {
      const dx = e.touches[0].clientX - startX
      const dy = e.touches[0].clientY - startY
      if (Math.abs(dy) > Math.abs(dx)) return
      const atLeft = el.scrollLeft <= 0 && dx > 0
      const atRight = el.scrollLeft + el.clientWidth >= el.scrollWidth - 1 && dx < 0
      if (atLeft || atRight) {
        pull = Math.sign(dx) * Math.min(60, Math.abs(dx) * 0.3)
        track.current.style.transform = `translateX(${pull}px)`
      }
    }
    function onEnd() {
      if (!pull) return
      track.current.style.transition = 'transform 280ms cubic-bezier(0.2, 0.8, 0.2, 1)'
      track.current.style.transform = 'translateX(0)'
      pull = 0
    }
    if (!reduce) {
      el.addEventListener('touchstart', onStart, { passive: true })
      el.addEventListener('touchmove', onMove, { passive: true })
      el.addEventListener('touchend', onEnd)
      el.addEventListener('touchcancel', onEnd)
    }
    return () => {
      el.removeEventListener('scroll', updateEnds)
      window.removeEventListener('resize', updateEnds)
      el.removeEventListener('touchstart', onStart)
      el.removeEventListener('touchmove', onMove)
      el.removeEventListener('touchend', onEnd)
      el.removeEventListener('touchcancel', onEnd)
    }
  }, [])

  function step(dir) {
    const el = scroller.current
    const card = el.querySelector('li')
    const gap = 24
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollBy({ left: dir * (card.offsetWidth + gap), behavior: reduce ? 'auto' : 'smooth' })
  }

  return (
    <div>
      <div
        ref={scroller}
        className="overflow-x-auto snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden -mx-6 px-6 md:mx-0 md:px-0"
        style={{ overscrollBehaviorX: 'contain' }}
        tabIndex={0}
        aria-label="What clients say. Scroll sideways for more."
      >
        <ul ref={track} className="list-none m-0 p-0 flex gap-6 will-change-transform">
          {quotes.map((q) => (
            <li
              key={q.quote}
              className="snap-start shrink-0 w-[calc(50%-12px)] max-md:w-[84%]"
            >
              <QuoteCard {...q} />
            </li>
          ))}
        </ul>
      </div>
      <div className="flex justify-end gap-3 mt-6 max-md:hidden">
        <button type="button" className={arrowBtn} onClick={() => step(-1)} disabled={atStart} aria-label="Previous quotes">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6" /></svg>
        </button>
        <button type="button" className={arrowBtn} onClick={() => step(1)} disabled={atEnd} aria-label="Next quotes">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 18l6-6-6-6" /></svg>
        </button>
      </div>
    </div>
  )
}
