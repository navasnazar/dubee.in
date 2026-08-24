import logo from "../assets/dubee-logo-full.png"

const shopLinks = ["New Arrivals", "Ethnic Edit", "Western Wear", "Party Edit", "Casual Luxe"]
const helpLinks = ["Track Order", "Shipping & Returns", "Size Guide", "FAQs", "Contact Us"]
const companyLinks = ["About Dubee", "Careers", "Privacy Policy", "Terms of Service"]

const InstagramIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" {...props}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
  </svg>
)

const FacebookIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" {...props}>
    <path d="M14 8.5h2.5V5H14c-2.2 0-4 1.8-4 4v2H8v3.5h2V21h3.5v-6.5H16l.5-3.5h-3V9c0-.55.45-1 1-1Z" />
  </svg>
)

const PinterestIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" {...props}>
    <circle cx="12" cy="12" r="9" />
    <path d="M9.5 18c1-3 1.8-6.2 1.8-6.2M14.8 9.3c1.6.9 1.7 3.7-.3 5-1.4.9-3.3.3-3.3-1.6 0-1.9 1.4-3.4 3.1-3.4 1.9 0 3 1.3 3 3 0 2.4-1.4 4.5-3.4 4.5" />
  </svg>
)

export default function Footer() {
  return (
    <footer id="footer" className="border-t border-ink/10 bg-cream-dark px-4 pt-16 pb-8">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-4">
          <div className="col-span-2 sm:col-span-1">
            <img src={logo} alt="Dubee Clothing" className="h-14 w-auto object-contain" />
            <p className="mt-3 max-w-xs text-sm text-ink-soft">
              Contemporary dresses for the woman who dresses for herself. Designed with intention, worn with confidence.
            </p>
            <div className="mt-5 flex gap-3">
              {[
                { Icon: InstagramIcon, href: "https://www.instagram.com/dubee.in/", label: "Instagram" },
                { Icon: FacebookIcon, href: "#", label: "Facebook" },
                { Icon: PinterestIcon, href: "#", label: "Pinterest" },
              ].map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noreferrer" : undefined}
                  aria-label={label}
                  className="glass flex h-9 w-9 items-center justify-center rounded-full text-ink transition-transform hover:-translate-y-0.5"
                >
                  <Icon width={15} height={15} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-4 text-xs tracking-widest uppercase text-ink">Shop</p>
            <ul className="space-y-2.5">
              {shopLinks.map((l) => (
                <li key={l}>
                  <a href="#arrivals" className="text-sm text-ink-soft hover:text-gold transition-colors">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-4 text-xs tracking-widest uppercase text-ink">Help</p>
            <ul className="space-y-2.5">
              {helpLinks.map((l) => (
                <li key={l}>
                  <a href="#" className="text-sm text-ink-soft hover:text-gold transition-colors">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-4 text-xs tracking-widest uppercase text-ink">Company</p>
            <ul className="space-y-2.5">
              {companyLinks.map((l) => (
                <li key={l}>
                  <a href="#" className="text-sm text-ink-soft hover:text-gold transition-colors">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-ink/10 pt-6 text-xs text-ink-soft sm:flex-row">
          <p>&copy; {new Date().getFullYear()} Dubee Clothing. All rights reserved.</p>
          <p>Made with care, for every occasion.</p>
        </div>
      </div>
    </footer>
  )
}
