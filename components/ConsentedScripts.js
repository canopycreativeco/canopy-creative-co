'use client'

import Script from 'next/script'
import { useConsent } from '@/lib/consent'

/* Every third-party script on the site goes in here, so none of them load until the
   visitor clicks Accept. See lib/consent.js. */

const GA_ID = 'G-LYG1SEG3Q5'

export default function ConsentedScripts() {
  if (useConsent() !== 'accepted') return null

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${GA_ID}');
        `}
      </Script>
    </>
  )
}
