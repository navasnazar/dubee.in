import { motion } from "framer-motion"
import { ArrowDownRight, Sparkles } from "lucide-react"
import heroImage from "../assets/instagram/02-butterfly-tee-profile.jpg"
import badgeImage from "../assets/instagram/08-lilac-floral-maxi-dress.jpg"
import logo from "../assets/dubee-logo-full.png"

const heading = "Wear the".split(" ")
const heading2 = "moment.".split(" ")

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden pt-32 pb-16 px-4">
      {/* ambient blobs */}
      <div className="blob absolute -top-24 -left-24 h-96 w-96 rounded-full bg-blush/70" />
      <div className="blob absolute top-1/3 -right-32 h-[28rem] w-[28rem] rounded-full bg-gold-light/40" />
      <div className="blob absolute bottom-0 left-1/4 h-72 w-72 rounded-full bg-rose/20" />

      <div className="relative mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-2">
        <div>
          <motion.img
            src={logo}
            alt="Dubee Clothing"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0, duration: 0.6 }}
            className="mb-6 h-20 w-auto object-contain sm:h-24"
          />

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.6 }}
            className="glass mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs tracking-widest text-ink-soft uppercase"
          >
            <Sparkles size={13} className="text-gold" />
            New Season Edit — 2026
          </motion.div>

          <h1 className="font-display text-6xl leading-[1.05] text-ink sm:text-7xl lg:text-[5.5rem]">
            {heading.map((word, i) => (
              <motion.span
                key={word}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + i * 0.08, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="inline-block mr-4"
              >
                {word}
              </motion.span>
            ))}
            <br />
            {heading2.map((word, i) => (
              <motion.span
                key={word}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + i * 0.08, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="text-gradient italic inline-block"
              >
                {word}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65, duration: 0.6 }}
            className="mt-6 max-w-md text-base text-ink-soft leading-relaxed"
          >
            Contemporary dresses designed in small batches for the woman who
            dresses for herself. Ethnic drapes, western silhouettes, and
            occasion wear — curated by Dubee Clothing.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#arrivals"
              className="group inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 text-sm text-cream tracking-wide transition-transform hover:-translate-y-0.5"
            >
              Shop New Arrivals
              <ArrowDownRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>
            <a
              href="#collections"
              className="glass inline-flex items-center rounded-full px-7 py-3.5 text-sm text-ink tracking-wide transition-transform hover:-translate-y-0.5"
            >
              Explore Collections
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.6 }}
            className="mt-12 flex items-center gap-8 text-ink-soft"
          >
            <div>
              <p className="font-display text-3xl text-ink">12k+</p>
              <p className="text-xs tracking-wide">Happy customers</p>
            </div>
            <div className="h-8 w-px bg-ink/10" />
            <div>
              <p className="font-display text-3xl text-ink">180+</p>
              <p className="text-xs tracking-wide">Curated styles</p>
            </div>
            <div className="h-8 w-px bg-ink/10" />
            <div>
              <p className="font-display text-3xl text-ink">4.8★</p>
              <p className="text-xs tracking-wide">Average rating</p>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-md"
        >
          <div className="glass absolute -top-6 -left-6 z-10 flex items-center gap-3 rounded-2xl px-4 py-3 shadow-lg shadow-black/5">
            <img
              src={badgeImage}
              alt="Lilac Bloom Maxi Dress thumbnail"
              className="h-11 w-11 rounded-xl object-cover object-top"
            />
            <div>
              <p className="text-xs font-medium">Lilac Bloom Maxi Dress</p>
              <p className="text-xs text-gold">₹3,499</p>
            </div>
          </div>

          <div className="overflow-hidden rounded-[2rem] shadow-2xl shadow-black/10">
            <motion.img
              initial={{ scale: 1.15 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
              src={heroImage}
              alt="Model wearing a Dubee Clothing butterfly tee"
              className="h-[560px] w-full object-cover"
            />
          </div>

          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="glass absolute -bottom-8 -right-6 rounded-2xl px-5 py-4 shadow-lg shadow-black/5"
          >
            <p className="font-display text-2xl text-ink">30% OFF</p>
            <p className="text-xs text-ink-soft">on your first order</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
