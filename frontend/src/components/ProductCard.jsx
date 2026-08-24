import { motion } from "framer-motion"
import { Heart, ShoppingBag } from "lucide-react"
import { useState } from "react"
import QuickAddModal from "./QuickAddModal"

const tagStyles = {
  New: "bg-ink text-cream",
  Sale: "bg-rose text-cream",
  Bestseller: "bg-gold text-cream",
}

export default function ProductCard({ product, index }) {
  const [wishlisted, setWishlisted] = useState(false)
  const [showQuickAdd, setShowQuickAdd] = useState(false)

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay: (index % 4) * 0.08 }}
      className="group"
    >
      <div className="relative aspect-[3/4] overflow-hidden rounded-3xl bg-cream-dark">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />

        {product.tag && (
          <span
            className={`absolute left-3 top-3 rounded-full px-3 py-1 text-[10px] tracking-widest uppercase ${tagStyles[product.tag]}`}
          >
            {product.tag}
          </span>
        )}

        <button
          aria-label="Add to wishlist"
          onClick={() => setWishlisted((w) => !w)}
          className="glass absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full transition-transform hover:scale-110"
        >
          <Heart
            size={16}
            className={wishlisted ? "fill-rose text-rose" : "text-ink"}
          />
        </button>

        <div className="absolute inset-x-3 bottom-3 opacity-100 transition-all duration-300 sm:translate-y-16 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100">
          <button
            onClick={() => setShowQuickAdd(true)}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-ink py-3 text-xs tracking-wide text-cream shadow-lg"
          >
            <ShoppingBag size={14} />
            Quick Add
          </button>
        </div>
      </div>

      <div className="mt-4 flex items-start justify-between gap-2">
        <div>
          <p className="text-[11px] tracking-widest uppercase text-gold">{product.category}</p>
          <h3 className="font-display text-lg text-ink leading-snug">{product.name}</h3>
          <div className="mt-1 flex items-center gap-2">
            <span className="text-sm text-ink">₹{product.price.toLocaleString("en-IN")}</span>
            {product.compareAt && (
              <span className="text-xs text-ink-soft line-through">
                ₹{product.compareAt.toLocaleString("en-IN")}
              </span>
            )}
          </div>
        </div>
      </div>

      {showQuickAdd && (
        <QuickAddModal product={product} onClose={() => setShowQuickAdd(false)} />
      )}
    </motion.article>
  )
}
