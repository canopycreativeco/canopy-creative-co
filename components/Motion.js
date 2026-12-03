'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

/* The site's motion switch (brief Part 5). Renders nothing.

   - Adds `motion-ok` to <html> unless the visitor prefers reduced motion. Every motion
     rule in globals.css hangs off that class, so reduced motion gets a still site.
   - Section headlines below the fold get a left-to-right mask reveal the first time they
     scroll into view, once per page load. The italic orange word lands last, and the
     paragraph right after the headline fades in. Headlines already on screen when the
     page opens are left alone, so nothing visible blinks out and back. */
export default function Motion() {
  const pathname = usePathname()

  useEffect(() => {
    const root = document.documentElement
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      root.classList.remove('motion-ok')
      return
    }
    root.classList.add('motion-ok')

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue
          e.target.classList.add('is-in')
          io.unobserve(e.target)
        }
      },
      { rootMargin: '0px 0px -12% 0px' }
    )

    document.querySelectorAll('main section h2').forEach((h) => {
      if (h.dataset.reveal) return
      h.dataset.reveal = 'done'
      if (h.getBoundingClientRect().top < window.innerHeight) return
      h.classList.add('reveal-mask')
      io.observe(h)
    })

    return () => io.disconnect()
  }, [pathname])

  return null
}
