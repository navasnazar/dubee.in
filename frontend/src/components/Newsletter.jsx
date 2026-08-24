import { motion } from "framer-motion"
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react"
import { useState } from "react"

const ADMIN_EMAIL = "navasnazar@gmail.com"

export default function Newsletter() {
  const [email, setEmail] = useState("")
  const [status, setStatus] = useState("idle") // idle | submitting | success | error

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!email) return

    setStatus("submitting")
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${ADMIN_EMAIL}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          _subject: "New Newsletter Signup — Dubee Clothing",
          Email: email,
        }),
      })
      if (!res.ok) throw new Error("Request failed")
      setStatus("success")
    } catch {
      setStatus("error")
    }
  }

  return (
    <section className="mx-auto max-w-6xl px-4 pb-24">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden rounded-[2.5rem] bg-ink px-6 py-16 text-center sm:px-16"
      >
        <div className="blob absolute -top-16 left-1/4 h-64 w-64 rounded-full bg-gold/20" />
        <div className="blob absolute -bottom-20 right-1/4 h-72 w-72 rounded-full bg-rose/20" />

        <div className="relative">
          <p className="mb-3 text-xs tracking-[0.25em] uppercase text-gold-light">Join the inner circle</p>
          <h2 className="mx-auto max-w-xl font-display text-4xl text-cream sm:text-5xl">
            Get 15% off your first order
          </h2>
          <p className="mx-auto mt-4 max-w-md text-sm text-cream/70">
            Sign up for early access to new drops, styling edits, and members-only offers.
          </p>

          {status === "success" ? (
            <div className="mx-auto mt-8 flex max-w-md flex-col items-center gap-2 text-cream">
              <CheckCircle2 size={28} className="text-gold-light" />
              <p className="text-sm">You're on the list! Watch your inbox for your 15% code.</p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full rounded-full bg-cream/10 px-5 py-3.5 text-sm text-cream placeholder:text-cream/50 outline-none ring-1 ring-cream/20 focus:ring-gold"
              />
              <button
                type="submit"
                disabled={status === "submitting"}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-cream px-6 py-3.5 text-sm text-ink transition-transform hover:-translate-y-0.5 disabled:opacity-60"
              >
                {status === "submitting" ? (
                  <Loader2 size={15} className="animate-spin" />
                ) : (
                  <>
                    Subscribe
                    <ArrowRight size={15} />
                  </>
                )}
              </button>
            </form>
          )}

          {status === "error" && (
            <p className="mt-3 text-xs text-rose">
              Something went wrong — please try again in a moment.
            </p>
          )}
        </div>
      </motion.div>
    </section>
  )
}
