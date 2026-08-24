import { motion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import { categories } from "../data/products"

export default function Categories() {
  return (
    <section id="collections" className="mx-auto max-w-6xl px-4 py-24">
      <div className="mb-12 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="mb-2 text-xs tracking-[0.25em] uppercase text-gold">Shop by category</p>
          <h2 className="font-display text-4xl text-ink sm:text-5xl">
            Curated <span className="italic text-gradient">Collections</span>
          </h2>
        </div>
        <p className="max-w-xs text-sm text-ink-soft">
          From everyday drapes to occasion-ready gowns — find the edit that fits your moment.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
        {categories.map((cat, i) => (
          <motion.a
            href="#arrivals"
            key={cat.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: i * 0.08 }}
            whileHover={{ y: -6 }}
            className="group relative aspect-[3/4] overflow-hidden rounded-3xl"
          >
            <img
              src={cat.image}
              alt={cat.name}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />
            <div className="glass absolute inset-x-3 bottom-3 flex items-center justify-between rounded-2xl px-4 py-3">
              <div>
                <p className="font-display text-lg text-ink leading-tight">{cat.name}</p>
                <p className="text-[11px] text-ink-soft">{cat.tagline}</p>
              </div>
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink text-cream transition-transform group-hover:rotate-45">
                <ArrowUpRight size={15} />
              </span>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  )
}
