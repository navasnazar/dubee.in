import { motion } from "framer-motion"
import { Headset, RefreshCcw, ShieldCheck, Truck } from "lucide-react"

const items = [
  { icon: Truck, title: "Free Shipping", desc: "On orders above ₹2,999" },
  { icon: RefreshCcw, title: "7-Day Returns", desc: "No questions asked" },
  { icon: ShieldCheck, title: "Secure Payments", desc: "100% protected checkout" },
  { icon: Headset, title: "24/7 Support", desc: "We're here to help" },
]

export default function USPStrip() {
  return (
    <section className="mx-auto max-w-6xl px-4">
      <div className="glass grid grid-cols-2 gap-6 rounded-3xl px-6 py-8 sm:grid-cols-4 sm:px-10">
        {items.map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="flex flex-col items-start gap-2 sm:items-center sm:text-center"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-ink text-cream">
              <item.icon size={18} strokeWidth={1.5} />
            </span>
            <p className="text-sm font-medium text-ink">{item.title}</p>
            <p className="text-xs text-ink-soft">{item.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
