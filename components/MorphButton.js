'use client'

/* A submit button that turns into its own confirmation (brief Part 5, items 1 and 2).
   The label crossfades with a short blur, the arrow becomes a check, and nothing jumps.
   state: 'idle' | 'loading' | 'done'. Styles live in globals.css under .morph. */
export default function MorphButton({ state = 'idle', idleLabel, loadingLabel = 'Sending...', doneLabel, className = '', ...rest }) {
  return (
    <button
      {...rest}
      disabled={state !== 'idle' || rest.disabled}
      data-state={state}
      className={`morph ${className}`}
      aria-live="polite"
    >
      <span className="morph-labels">
        <span className="morph-idle">{state === 'loading' ? loadingLabel : idleLabel}</span>
        <span className="morph-done" aria-hidden={state !== 'done'}>{doneLabel}</span>
      </span>
      <span className="icon-swap morph-icon relative inline-block w-[18px] h-[18px] shrink-0" aria-hidden="true">
        <svg className="icon-a" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
        <svg className="icon-b" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 12.5l4.5 4.5L19 7.5" />
        </svg>
      </span>
    </button>
  )
}
