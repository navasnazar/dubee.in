import { motion } from "framer-motion"
import { useState } from "react"
import { products } from "../data/products"
import ProductCard from "./ProductCard"

const filters = ["All", "Ethnic Edit", "Western Wear", "Party Edit", "Casual Luxe"]
const PAGE_SIZE = 8

export default function ProductGrid() {
  const [active, setActive] = useState("All")
  const [expanded, setExpanded] = useState(false)

  const filtered =
    active === "All" ? products : products.filter((p) => p.category === active)
  const visible = expanded ? filtered : filtered.slice(0, PAGE_SIZE)

  const handleFilter = (f) => {
    setActive(f)
    setExpanded(false)
  }

  return (
    <section id="arrivals" className="mx-auto max-w-6xl px-4 py-24">
      <div className="mb-10 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
        <div>
          <p className="mb-2 text-xs tracking-[0.25em] uppercase text-gold">Fresh off the rack</p>
          <h2 className="font-display text-4xl text-ink sm:text-5xl">
            New <span className="italic text-gradient">Arrivals</span>
          </h2>
        </div>

        <div className="glass flex flex-wrap gap-1 rounded-full p-1.5">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => handleFilter(f)}
              className={`relative rounded-full px-4 py-2 text-xs tracking-wide transition-colors ${
                active === f ? "text-cream" : "text-ink-soft hover:text-ink"
              }`}
            >
              {active === f && (
                <motion.span
                  layoutId="filter-pill"
                  className="absolute inset-0 rounded-full bg-ink"
                  transition={{ type: "spring", duration: 0.5 }}
                />
              )}
              <span className="relative z-10">{f}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
        {visible.map((product, i) => (
          <ProductCard key={product.id} product={product} index={i} />
        ))}
      </div>

      {filtered.length > PAGE_SIZE && (
        <div className="mt-14 flex justify-center">
          <button
            onClick={() => setExpanded((e) => !e)}
            className="rounded-full border border-ink/15 px-8 py-3.5 text-sm tracking-wide text-ink transition-colors hover:bg-ink hover:text-cream"
          >
            {expanded ? "Show Less" : "View Full Collection"}
          </button>
        </div>
      )}
    </section>
  )
}
