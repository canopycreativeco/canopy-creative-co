'use client'

import { useSyncExternalStore } from 'react'

/* Cookie consent, in one place. Nothing from a third party may load in the browser until
   the visitor clicks Accept on the banner (components/CookieBanner.js). The one exception
   is a YouTube video, which loads when the visitor clicks play (SessionPlayer.js).

   ADDING A TRACKING PIXEL, ANALYTICS TOOL OR EMBED
   Never put the tag straight in app/layout.js or a page. Add scripts to
   components/ConsentedScripts.js. For an embed, call useConsent() and render it only when
   the value is 'accepted'. */

const KEY = 'ccc-cookie-consent'
const listeners = new Set()

// Used when the browser blocks localStorage, so the choice still holds until a reload.
let memory = 'undecided'
let settingsOpen = false

function read() {
  try {
    const stored = window.localStorage.getItem(KEY)
    if (stored === 'accepted' || stored === 'declined') return stored
  } catch {}
  return memory
}

function notify() {
  listeners.forEach((listener) => listener())
}

function subscribe(listener) {
  listeners.add(listener)
  window.addEventListener('storage', listener) // a choice made in another tab
  return () => {
    listeners.delete(listener)
    window.removeEventListener('storage', listener)
  }
}

function clearAnalyticsCookies() {
  const host = window.location.hostname.split('.')
  const names = document.cookie
    .split(';')
    .map((c) => c.split('=')[0].trim())
    .filter((name) => /^_(ga|gid|gat)/.test(name))
  for (const name of names) {
    const expired = `${name}=; Max-Age=0; path=/`
    document.cookie = expired
    // Google sets its cookies on the parent domain, so clear every level.
    for (let i = 0; i < host.length - 1; i++) {
      document.cookie = `${expired}; domain=.${host.slice(i).join('.')}`
    }
  }
}

export function setConsent(choice) {
  const withdrawn = read() === 'accepted' && choice === 'declined'
  memory = choice
  settingsOpen = false
  try {
    window.localStorage.setItem(KEY, choice)
  } catch {}
  if (withdrawn) {
    // Scripts that already ran can't be unloaded, so start the page again without them.
    clearAnalyticsCookies()
    window.location.reload()
    return
  }
  notify()
}

export function openCookieSettings() {
  settingsOpen = true
  notify()
}

/* 'accepted', 'declined' or 'undecided'. null while the server renders and before the
   browser has read the saved choice, so gated content is never in the page's HTML. */
export function useConsent() {
  return useSyncExternalStore(subscribe, read, () => null)
}

export function useCookieSettingsOpen() {
  return useSyncExternalStore(subscribe, () => settingsOpen, () => false)
}
