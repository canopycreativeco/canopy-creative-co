import PlusMinus from '@/components/PlusMinus'

/* The FAQ accordion, shared by The Canopy page and the homepage. Plain <details>, no JS.
   Motion lives in globals.css: answers open by animating height, the plus crossfades to
   a minus, and while one is open the others dim slightly (brief Part 5, items 2, 4, 5). */
export default function FaqList({ items }) {
  return (
    <div className="expand-list">
      {items.map(({ q, a }) => (
        <details
          key={q}
          className="expand bg-[#FFFCF6] border border-brown/10 rounded-[6px] px-6 py-[18px] mb-3 shadow-[0_1px_6px_rgba(59,30,8,0.04)] hover:border-orange/40 max-md:px-5"
        >
          <summary className="font-serif text-[18px] font-bold text-brown cursor-pointer list-none flex justify-between items-center gap-4 [&::-webkit-details-marker]:hidden">
            {q}
            <PlusMinus />
          </summary>
          <p className="text-[16px] text-brown/75 leading-[1.75] mt-3 max-w-[62ch]">{a}</p>
        </details>
      ))}
    </div>
  )
}
