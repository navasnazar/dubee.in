import { motion } from "framer-motion"
import { buildWhatsAppLink } from "../lib/whatsapp"
import WhatsAppIcon from "./WhatsAppIcon"

const MESSAGE =
  "Hi Dubee Clothing! I came across your collection and I'm interested in placing an order. Could you help me with the details?"

export default function WhatsAppButton() {
  return (
    <motion.a
      href={buildWhatsAppLink(MESSAGE)}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with Dubee Clothing on WhatsApp"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.2, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 right-6 z-[60] flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/20"
    >
      <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-40" />
      <WhatsAppIcon className="relative h-7 w-7" />
    </motion.a>
  )
}
