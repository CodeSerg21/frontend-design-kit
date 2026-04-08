// ChampionFooter
// Source: https://www.champion.com/
// Category: footers
// Auto-extracted from production site

export function ChampionFooter() {
  return (
    <footer className="bg-white text-black/90 pt-5 pb-2.5" style={{ fontFamily: "'Oswald', sans-serif" }}>
      <div className="w-full px-4 md:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row-reverse gap-8 md:gap-12">
          {/* Newsletter Aside */}
          <div className="md:w-1/3">
            <h3 className="text-[30px] font-bold leading-tight mb-2">15% OFF FIRST ORDER</h3>
            <p className="text-sm text-black/70 mb-4">
              Sign up to get all the latest news and exclusive offers.
            </p>
            <form className="flex items-center border-b border-black/20 pb-1 mb-3">
              <input
                type="email"
                placeholder="Email Address"
                className="flex-1 bg-transparent text-sm outline-none placeholder:text-black/40 py-2"
                aria-label="Email Address"
              />
              <button type="submit" aria-label="Join" className="ml-2 text-black hover:text-black/70 transition-colors">
                <svg viewBox="0 0 21 10" className="w-5 h-2.5" fill="currentColor">
                  <path d="m14.982 1.01.696-.717 3.803 3.691.011-.01.338.348.359.348-.012.01.012.011-.354.343-.343.353-.011-.011-3.803 3.692-.696-.718 3.266-3.17H.5v-1h17.748z" />
                </svg>
              </button>
            </form>
            <p className="text-[10px] text-black/50 leading-relaxed">
              By entering your email, you agree to Terms &amp; Conditions and acknowledge having read the Privacy Policy.
            </p>
          </div>

          {/* Footer Links */}
          <div className="flex-1">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Customer Service */}
              <div>
                <h4 className="text-[13px] font-bold uppercase tracking-[0.06em] mb-3">Customer Service</h4>
                <ul className="space-y-2">
                  {[
                    { label: "Contact Us", href: "/pages/contact-us" },
                    { label: "Shipping & Delivery", href: "/pages/shipping-delivery" },
                    { label: "Returns & Exchanges", href: "/pages/returns-exchanges" },
                    { label: "Klarna", href: "/pages/klarna" },
                    { label: "Authentic Membership FAQs", href: "/pages/authentic-membership-faqs" },
                    { label: "Seel Insurance", href: "/pages/seel-insurance" },
                    { label: "Route Insurance", href: "/pages/route-insurance" },
                    { label: "Current Offers", href: "/pages/current-offers" },
                    { label: "Heroes Discount 10% Off", href: "/collections/id-me-eligible-products" },
                  ].map((link) => (
                    <li key={link.href}>
                      <a href={link.href} className="text-sm text-black/70 hover:text-black transition-colors">
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Company */}
              <div>
                <h4 className="text-[13px] font-bold uppercase tracking-[0.06em] mb-3">Company</h4>
                <ul className="space-y-2">
                  {[
                    { label: "About Champion", href: "/pages/about-champion" },
                    { label: "Gift Cards", href: "/products/e-gift-card-red-logo" },
                    { label: "Size Guides", href: "/pages/size-guides" },
                    { label: "Team Uniforms", href: "https://championteamwear.com/" },
                    { label: "Champions for Champion", href: "/pages/champions-for-champion" },
                  ].map((link) => (
                    <li key={link.href}>
                      <a href={link.href} className="text-sm text-black/70 hover:text-black transition-colors">
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
