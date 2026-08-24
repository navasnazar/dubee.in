import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import Marquee from "./components/Marquee"
import Categories from "./components/Categories"
import VideoReel from "./components/VideoReel"
import ProductGrid from "./components/ProductGrid"
import USPStrip from "./components/USPStrip"
import Testimonials from "./components/Testimonials"
import Newsletter from "./components/Newsletter"
import Footer from "./components/Footer"
import WhatsAppButton from "./components/WhatsAppButton"

export default function App() {
  return (
    <div className="min-h-screen bg-cream text-ink">
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Categories />
        <VideoReel />
        <ProductGrid />
        <USPStrip />
        <Testimonials />
        <Newsletter />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  )
}
