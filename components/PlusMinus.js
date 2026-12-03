/* Plus that crossfades to a minus with a short blur when its <details> opens
   (brief Part 5, item 2). Styles live in globals.css under .icon-swap. */
export default function PlusMinus({ className = '' }) {
  return (
    <span className={`icon-swap relative inline-block w-5 h-5 shrink-0 text-orange ${className}`} aria-hidden="true">
      <svg className="icon-a" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <path d="M12 5v14M5 12h14" />
      </svg>
      <svg className="icon-b" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <path d="M5 12h14" />
      </svg>
    </span>
  )
}
