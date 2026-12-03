/* One client quote. Same card everywhere on the site, whatever the attribution. */
export default function QuoteCard({ quote, who, className = '' }) {
  return (
    <figure
      className={`m-0 h-full flex flex-col bg-[#FFFCF6] border-l-[3px] border-orange rounded-r-[6px] px-7 py-6 shadow-[0_2px_12px_rgba(59,30,8,0.05)] ${className}`}
    >
      <blockquote className="m-0 flex-1">
        <p className="font-serif italic text-[17px] text-brown leading-[1.6] mb-3">&ldquo;{quote}&rdquo;</p>
      </blockquote>
      <figcaption className="text-[13px] text-brown/55">{who}</figcaption>
    </figure>
  )
}
