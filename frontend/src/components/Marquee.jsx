const items = [
  "Free Shipping Over ₹2,999",
  "New Season Edit",
  "Handcrafted Ethnic Wear",
  "Easy 7-Day Returns",
  "Made For You",
]

export default function Marquee() {
  const loop = [...items, ...items]

  return (
    <div className="border-y border-ink/10 bg-ink py-3.5 overflow-hidden">
      <div className="marquee-track">
        {loop.map((item, i) => (
          <div key={i} className="flex items-center shrink-0 px-6">
            <span className="text-xs tracking-[0.2em] uppercase text-cream/90">{item}</span>
            <span className="ml-6 h-1 w-1 rounded-full bg-gold" />
          </div>
        ))}
      </div>
    </div>
  )
}
