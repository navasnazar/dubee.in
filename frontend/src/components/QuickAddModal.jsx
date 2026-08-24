import { AnimatePresence, motion } from "framer-motion"
import { CheckCircle2, Loader2, X } from "lucide-react"
import { useState } from "react"
import { createPortal } from "react-dom"
import { buildWhatsAppLink } from "../lib/whatsapp"
import WhatsAppIcon from "./WhatsAppIcon"

const ADMIN_EMAIL = "navasnazar@gmail.com"
const SIZES = ["XS", "S", "M", "L", "XL", "XXL", "Free Size"]

export default function QuickAddModal({ product, onClose }) {
  const [form, setForm] = useState({
    name: "",
    mobile: "",
    location: "",
    size: "M",
    quantity: 1,
    note: "",
  })
  const [status, setStatus] = useState("idle") // idle | submitting | success | error

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const whatsappMessage = `Hi Dubee Clothing! I'm interested in ordering:\n\n*${product.name}* (₹${product.price.toLocaleString("en-IN")})\nSize: ${form.size}\nQuantity: ${form.quantity}\n\nMy name: ${form.name || "___"}\nLocation: ${form.location || "___"}`

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.name || !form.mobile || !form.location) return

    setStatus("submitting")
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${ADMIN_EMAIL}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          _subject: `New Order Request — ${product.name}`,
          Product: product.name,
          Price: `₹${product.price.toLocaleString("en-IN")}`,
          Name: form.name,
          Mobile: form.mobile,
          Location: form.location,
          Size: form.size,
          Quantity: form.quantity,
          Note: form.note || "—",
        }),
      })
      if (!res.ok) throw new Error("Request failed")
      setStatus("success")
    } catch {
      setStatus("error")
    }
  }

  return createPortal(
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-[100] flex items-end justify-center bg-ink/50 backdrop-blur-sm sm:items-center sm:p-4"
      >
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 40, opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-md rounded-t-3xl border border-ink/10 bg-cream sm:rounded-3xl p-6 shadow-2xl sm:p-8"
        >
          <button
            aria-label="Close"
            onClick={onClose}
            className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full text-ink-soft hover:bg-ink/5"
          >
            <X size={18} />
          </button>

          {status === "success" ? (
            <div className="flex flex-col items-center py-6 text-center">
              <CheckCircle2 size={44} className="mb-4 text-gold" />
              <h3 className="font-display text-2xl text-ink">Request received!</h3>
              <p className="mt-2 text-sm text-ink-soft">
                Thanks {form.name.split(" ")[0]}, we've got your details for the{" "}
                <span className="font-medium text-ink">{product.name}</span>. Our team will call
                you on {form.mobile} shortly to confirm your order.
              </p>
              <button
                onClick={onClose}
                className="mt-6 rounded-full bg-ink px-6 py-3 text-sm text-cream"
              >
                Done
              </button>
            </div>
          ) : (
            <>
              <div className="mb-5 flex items-center gap-3">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-16 w-16 rounded-xl object-cover"
                />
                <div>
                  <p className="font-display text-lg leading-tight text-ink">{product.name}</p>
                  <p className="text-sm text-gold">₹{product.price.toLocaleString("en-IN")}</p>
                </div>
              </div>

              <p className="mb-4 text-xs text-ink-soft">
                Backend ordering is coming soon — for now, share your details and our team will
                personally reach out to confirm your order.
              </p>

              <form onSubmit={handleSubmit} className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <input
                    required
                    placeholder="Full name"
                    value={form.name}
                    onChange={update("name")}
                    className="col-span-2 rounded-xl border border-ink/20 bg-white px-4 py-2.5 text-sm text-ink placeholder:text-ink-soft/70 outline-none focus:border-gold"
                  />
                  <input
                    required
                    type="tel"
                    placeholder="Mobile number"
                    value={form.mobile}
                    onChange={update("mobile")}
                    className="col-span-2 rounded-xl border border-ink/20 bg-white px-4 py-2.5 text-sm text-ink placeholder:text-ink-soft/70 outline-none focus:border-gold"
                  />
                  <input
                    required
                    placeholder="Delivery location / city"
                    value={form.location}
                    onChange={update("location")}
                    className="col-span-2 rounded-xl border border-ink/20 bg-white px-4 py-2.5 text-sm text-ink placeholder:text-ink-soft/70 outline-none focus:border-gold"
                  />
                  <select
                    value={form.size}
                    onChange={update("size")}
                    className="rounded-xl border border-ink/20 bg-white px-4 py-2.5 text-sm text-ink placeholder:text-ink-soft/70 outline-none focus:border-gold"
                  >
                    {SIZES.map((s) => (
                      <option key={s} value={s}>
                        Size: {s}
                      </option>
                    ))}
                  </select>
                  <input
                    type="number"
                    min={1}
                    value={form.quantity}
                    onChange={update("quantity")}
                    className="rounded-xl border border-ink/20 bg-white px-4 py-2.5 text-sm text-ink placeholder:text-ink-soft/70 outline-none focus:border-gold"
                  />
                  <textarea
                    placeholder="Anything else? (optional)"
                    value={form.note}
                    onChange={update("note")}
                    rows={2}
                    className="col-span-2 resize-none rounded-xl border border-ink/20 bg-white px-4 py-2.5 text-sm text-ink placeholder:text-ink-soft/70 outline-none focus:border-gold"
                  />
                </div>

                {status === "error" && (
                  <p className="text-xs text-rose">
                    Something went wrong sending your request — please try WhatsApp instead below.
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-ink py-3.5 text-sm text-cream disabled:opacity-60"
                >
                  {status === "submitting" && <Loader2 size={16} className="animate-spin" />}
                  {status === "submitting" ? "Sending..." : "Send Order Request"}
                </button>
              </form>

              <div className="my-4 flex items-center gap-3">
                <span className="h-px flex-1 bg-ink/10" />
                <span className="text-[11px] uppercase tracking-widest text-ink-soft">or</span>
                <span className="h-px flex-1 bg-ink/10" />
              </div>

              <a
                href={buildWhatsAppLink(whatsappMessage)}
                target="_blank"
                rel="noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-full border border-[#25D366]/40 py-3.5 text-sm text-[#128C4A]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Order directly via WhatsApp
              </a>
            </>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>,
    document.body
  )
}
