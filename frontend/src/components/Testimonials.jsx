import { motion } from "framer-motion"
import { Star } from "lucide-react"
import { testimonials } from "../data/products"

export default function Testimonials() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-4 py-24">
      <div className="mb-12 text-center">
        <p className="mb-2 text-xs tracking-[0.25em] uppercase text-gold">Loved by our customers</p>
        <h2 className="font-display text-4xl text-ink sm:text-5xl">
          Words from the <span className="italic text-gradient">community</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {testimonials.map((t, i) => (
          <motion.figure
            key={t.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.55, delay: i * 0.1 }}
            className="glass rounded-3xl p-7"
          >
            <div className="mb-4 flex gap-1">
              {Array.from({ length: 5 }).map((_, idx) => (
                <Star
                  key={idx}
                  size={14}
                  className={idx < t.rating ? "fill-gold text-gold" : "text-ink/20"}
                />
              ))}
            </div>
            <blockquote className="text-sm leading-relaxed text-ink-soft">"{t.quote}"</blockquote>
            <figcaption className="mt-5 font-display text-lg text-ink">— {t.name}</figcaption>
          </motion.figure>
        ))}
      </div>
    </section>
  )
}
