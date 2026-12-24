'use client'

import { useEffect, useRef, useState } from 'react'
import { CANOPY_CHECKOUT_URL } from '@/lib/site'
import { openCookieSettings, useConsent } from '@/lib/consent'
import { Thumbnail, PlayBadge } from '@/components/SessionWatchCard'

/* The session video, on YouTube's privacy-enhanced player (youtube-nocookie.com).

   The iframe is plain HTML, so the video plays even if the IFrame Player API never loads.
   The API is only there to catch the "ended" state and cover YouTube's suggested videos
   with our own end screen. If the API fails, the page's call to action under the video is
   the fallback.

   Nothing from YouTube loads until the visitor accepts cookies. Before that the player is
   a thumbnail with a button that opens the cookie banner.

   Options, all off by default so /session renders exactly as before:
     clickToLoad  show the YouTube thumbnail with a play button, and only load the player
                  when someone clicks it. The click starts playback, so there is no second
                  click. Nothing plays on its own.
     endEyebrow,
     endHeadline  the end screen's label and line, for a video that is not the session.
     playerId     the iframe id, so two players never share one. */

const btnPrimary =
  'inline-block bg-orange text-cream text-[14px] font-semibold tracking-[0.04em] px-8 py-[15px] rounded-full no-underline transition-all duration-200 hover:bg-[#b04400] hover:-translate-y-px text-center'

const ENDED = 0
const PLAYING = 1

function loadYouTubeApi() {
  if (typeof window === 'undefined') return Promise.reject()
  if (window.YT && window.YT.Player) return Promise.resolve(window.YT)
  return new Promise((resolve, reject) => {
    const previous = window.onYouTubeIframeAPIReady
    window.onYouTubeIframeAPIReady = () => {
      if (typeof previous === 'function') previous()
      resolve(window.YT)
    }
    if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
      const tag = document.createElement('script')
      tag.src = 'https://www.youtube.com/iframe_api'
      tag.async = true
      tag.onerror = reject
      document.head.appendChild(tag)
    }
  })
}

const DEFAULT_END_EYEBROW = 'That’s the session'
const DEFAULT_END_HEADLINE = (
  <>
    The replay, the starter prompt and the tools live in{' '}
    <em className="text-orange italic">The Canopy.</em>
  </>
)

export default function SessionPlayer({
  videoId,
  title,
  clickToLoad = false,
  endEyebrow = DEFAULT_END_EYEBROW,
  endHeadline = DEFAULT_END_HEADLINE,
  playerId = 'session-player',
}) {
  const iframeRef = useRef(null)
  const playerRef = useRef(null)
  const [ended, setEnded] = useState(false)
  const [loaded, setLoaded] = useState(!clickToLoad)
  const captionsHandled = useRef(false)
  const consent = useConsent()
  const showPlayer = loaded && consent === 'accepted'
  // null means the saved choice has not been read yet, so don't flash the notice.
  const showNotice = loaded && consent !== null && consent !== 'accepted'

  useEffect(() => {
    if (!showPlayer) return
    let cancelled = false
    loadYouTubeApi()
      .then((YT) => {
        if (cancelled || !iframeRef.current) return
        playerRef.current = new YT.Player(iframeRef.current, {
          events: {
            onStateChange: (e) => {
              if (e.data === ENDED) setEnded(true)
              if (e.data === PLAYING) {
                setEnded(false)
                // Captions start off. YouTube can switch them on from the viewer's own
                // settings, so turn them off once, on first play. The CC button still
                // works, and a viewer who turns them back on keeps them.
                if (!captionsHandled.current) {
                  captionsHandled.current = true
                  try {
                    e.target.unloadModule('captions')
                  } catch {}
                }
              }
            },
          },
        })
      })
      .catch(() => {
        // No end screen. The call to action under the video still shows.
      })
    return () => {
      cancelled = true
    }
  }, [showPlayer])

  function watchAgain() {
    const player = playerRef.current
    if (player && player.seekTo) {
      player.seekTo(0)
      player.playVideo()
    }
    setEnded(false)
  }

  const src =
    `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}` +
    '?enablejsapi=1&rel=0&modestbranding=1&playsinline=1' +
    // Only after a click on the thumbnail, so the click itself starts the video.
    (clickToLoad ? '&autoplay=1' : '')

  return (
    <div className="relative w-full aspect-video rounded-[8px] overflow-hidden bg-brown-dark shadow-[0_16px_40px_rgba(0,0,0,0.25)]">
      {showPlayer ? (
        <iframe
          ref={iframeRef}
          id={playerId}
          src={src}
          title={title}
          loading="lazy"
          className="absolute inset-0 w-full h-full border-0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      ) : loaded ? (
        <>
          <Thumbnail videoId={videoId} alt="" />
          {showNotice && (
            <div className="absolute inset-0 bg-brown/85 flex flex-col items-center justify-center text-center px-6">
              <p className="text-cream text-[16px] leading-[1.6] max-w-[420px] mb-5 max-md:text-[14px] max-md:mb-4">
                This video plays through YouTube, which can set cookies. Accept cookies and
                it will load right here.
              </p>
              <button type="button" onClick={openCookieSettings} className={`${btnPrimary} cursor-pointer`}>
                Cookie settings
              </button>
            </div>
          )}
        </>
      ) : (
        <button
          type="button"
          onClick={() => setLoaded(true)}
          className="group absolute inset-0 w-full h-full cursor-pointer"
          aria-label={`Play video: ${title}`}
        >
          <Thumbnail videoId={videoId} alt="" />
          <PlayBadge />
        </button>
      )}

      {ended && (
        <div className="absolute inset-0 bg-brown flex flex-col items-center justify-center text-center px-6">
          <div
            className="absolute inset-0 pointer-events-none"
            aria-hidden="true"
            style={{ background: 'radial-gradient(ellipse 70% 60% at 50% 0%, rgba(204,78,0,0.22) 0%, transparent 65%)' }}
          />
          <div className="relative max-w-[460px]">
            <p className="text-[12px] font-semibold tracking-[0.24em] uppercase text-orange mb-4">
              {endEyebrow}
            </p>
            <p
              className="font-serif font-bold text-cream leading-[1.25] mb-7"
              style={{ fontSize: 'clamp(22px, 3vw, 32px)' }}
            >
              {endHeadline}
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <a href={CANOPY_CHECKOUT_URL} target="_blank" rel="noopener" className={btnPrimary}>
                Join The Canopy
              </a>
              <button
                type="button"
                onClick={watchAgain}
                className="text-[14px] font-medium tracking-[0.04em] px-8 py-[15px] border-[1.5px] border-cream/25 text-cream/75 rounded-full transition-all duration-200 hover:border-cream/60 hover:text-cream"
              >
                Watch again
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
