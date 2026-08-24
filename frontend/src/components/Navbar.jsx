import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Heart, Menu, Search, ShoppingBag, X } from "lucide-react"
import logo from "../assets/dubee-logo-full.png"

const links = [
  { label: "Home", href: "#home" },
  { label: "Collections", href: "#collections" },
  { label: "New Arrivals", href: "#arrivals" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#footer" },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 inset-x-0 z-50 flex justify-center px-4 pt-4"
    >
      <div
        className={`w-full max-w-6xl flex items-center justify-between rounded-full px-5 sm:px-8 transition-all duration-500 ${
          scrolled ? "glass shadow-lg shadow-black/5 py-2.5" : "bg-transparent py-4"
        }`}
      >
        <a href="#home" className="flex items-center">
          <img src={logo} alt="Dubee Clothing" className="h-10 sm:h-12 w-auto object-contain" />
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm tracking-wide text-ink-soft hover:text-gold transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-4">
          <button aria-label="Search" className="hidden sm:inline-flex p-2 rounded-full hover:bg-white/60 transition-colors">
            <Search size={19} strokeWidth={1.5} />
          </button>
          <button aria-label="Wishlist" className="hidden sm:inline-flex p-2 rounded-full hover:bg-white/60 transition-colors">
            <Heart size={19} strokeWidth={1.5} />
          </button>
          <button aria-label="Cart" className="relative p-2 rounded-full hover:bg-white/60 transition-colors">
            <ShoppingBag size={19} strokeWidth={1.5} />
            <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-gold text-[10px] text-white">
              0
            </span>
          </button>
          <button
            aria-label="Menu"
            onClick={() => setOpen(true)}
            className="md:hidden p-2 rounded-full hover:bg-white/60 transition-colors"
          >
            <Menu size={20} strokeWidth={1.5} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 glass-dark md:hidden"
          >
            <div className="flex justify-end p-6">
              <button aria-label="Close menu" onClick={() => setOpen(false)} className="p-2 text-cream">
                <X size={26} strokeWidth={1.5} />
              </button>
            </div>
            <motion.nav
              initial="hidden"
              animate="visible"
              variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
              className="flex flex-col items-center gap-8 pt-10"
            >
              {links.map((link) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } }}
                  className="font-display text-3xl text-cream"
                >
                  {link.label}
                </motion.a>
              ))}
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
