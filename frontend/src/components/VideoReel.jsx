import { motion } from "framer-motion"
import { Pause, Play, Volume2, VolumeX } from "lucide-react"
import { useEffect, useRef, useState } from "react"

const reels = [
  {
    id: "reel-1",
    title: "Behind the Scenes",
    src: "/videos/01-behind-the-scenes.mp4",
    poster: "/videos/01-behind-the-scenes-poster.jpg",
  },
  {
    id: "reel-2",
    title: "Styling Edit",
    src: "/videos/02-styling-reel.mp4",
    poster: "/videos/02-styling-reel-poster.jpg",
  },
  {
    id: "reel-3",
    title: "New Collection Drop",
    src: "/videos/03-collection-drop.mp4",
    poster: "/videos/03-collection-drop-poster.jpg",
  },
]

function ReelCard({ reel, index }) {
  const containerRef = useRef(null)
  const videoRef = useRef(null)
  const [loaded, setLoaded] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(true)

  // Mount the <video> (and start autoplay) once the card first scrolls into view.
  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLoaded(true)
          setPlaying(true)
        } else {
          setPlaying(false)
        }
      },
      { threshold: 0.35 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  // Sync the actual <video> element to `playing` — runs after the element exists.
  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    if (playing) {
      video.play().catch(() => setPlaying(false))
    } else {
      video.pause()
    }
  }, [playing, loaded])

  const togglePlay = () => {
    setLoaded(true)
    setPlaying((p) => !p)
  }

  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay: index * 0.1 }}
      className="group relative aspect-[9/16] cursor-pointer overflow-hidden rounded-3xl bg-ink"
      onClick={togglePlay}
    >
      {loaded ? (
        <video
          ref={videoRef}
          src={reel.src}
          poster={reel.poster}
          muted={muted}
          loop
          playsInline
          preload="none"
          className="h-full w-full object-cover"
        />
      ) : (
        <img
          src={reel.poster}
          alt={reel.title}
          loading="lazy"
          className="h-full w-full object-cover"
        />
      )}

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/5 to-transparent" />

      <div
        className={`absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${
          playing ? "opacity-0 group-hover:opacity-100" : "opacity-100"
        }`}
      >
        <span className="glass-dark flex h-14 w-14 items-center justify-center rounded-full text-cream">
          {playing ? <Pause size={20} /> : <Play size={20} className="ml-0.5" />}
        </span>
      </div>

      <button
        aria-label={muted ? "Unmute video" : "Mute video"}
        onClick={(e) => {
          e.stopPropagation()
          setMuted((m) => !m)
        }}
        className="glass-dark absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full text-cream transition-transform hover:scale-110"
      >
        {muted ? <VolumeX size={15} /> : <Volume2 size={15} />}
      </button>

      <p className="pointer-events-none absolute inset-x-4 bottom-4 font-display text-lg text-cream">
        {reel.title}
      </p>
    </motion.div>
  )
}

export default function VideoReel() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-24">
      <div className="mb-10 text-center">
        <p className="mb-2 text-xs tracking-[0.25em] uppercase text-gold">@dubee.in</p>
        <h2 className="font-display text-4xl text-ink sm:text-5xl">
          Watch the <span className="italic text-gradient">Edit</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
        {reels.map((reel, i) => (
          <ReelCard key={reel.id} reel={reel} index={i} />
        ))}
      </div>
    </section>
  )
}
