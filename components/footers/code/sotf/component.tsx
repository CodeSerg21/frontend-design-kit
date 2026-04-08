// SotfFooter
// Source: https://www.sotf.com/
// Category: footers
// Style: Minimal athletic brand footer, dark bg, uppercase links, newsletter
// Note: Original extraction hit Cloudflare block — reconstructed from brand reference
// Tailwind-native — copy-paste ready

export function SotfFooter() {
  return (
    <footer className="bg-black text-white">
      {/* Newsletter */}
      <div className="border-b border-white/10 py-12 px-4 lg:px-8">
        <div className="mx-auto max-w-7xl text-center">
          <p className="text-xs font-semibold uppercase tracking-widest mb-4">
            Join the movement
          </p>
          <form className="mx-auto flex max-w-md gap-2">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 border-b border-white/30 bg-transparent px-0 py-2 text-sm text-white placeholder:text-white/40 focus:border-white focus:outline-none"
            />
            <button
              type="submit"
              className="text-xs font-semibold uppercase tracking-widest text-white hover:text-white/70 transition-colors"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Link columns */}
      <div className="mx-auto max-w-7xl px-4 lg:px-8 py-12">
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest mb-4">Shop</h3>
            <ul className="space-y-2">
              <li><a href="/collections/new" className="text-sm text-white/60 hover:text-white transition-colors">New Arrivals</a></li>
              <li><a href="/collections/best-sellers" className="text-sm text-white/60 hover:text-white transition-colors">Best Sellers</a></li>
              <li><a href="/collections/tops" className="text-sm text-white/60 hover:text-white transition-colors">Tops</a></li>
              <li><a href="/collections/bottoms" className="text-sm text-white/60 hover:text-white transition-colors">Bottoms</a></li>
              <li><a href="/collections/accessories" className="text-sm text-white/60 hover:text-white transition-colors">Accessories</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest mb-4">Help</h3>
            <ul className="space-y-2">
              <li><a href="/pages/faq" className="text-sm text-white/60 hover:text-white transition-colors">FAQ</a></li>
              <li><a href="/pages/shipping" className="text-sm text-white/60 hover:text-white transition-colors">Shipping</a></li>
              <li><a href="/pages/returns" className="text-sm text-white/60 hover:text-white transition-colors">Returns</a></li>
              <li><a href="/pages/contact" className="text-sm text-white/60 hover:text-white transition-colors">Contact Us</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest mb-4">About</h3>
            <ul className="space-y-2">
              <li><a href="/pages/our-story" className="text-sm text-white/60 hover:text-white transition-colors">Our Story</a></li>
              <li><a href="/pages/sustainability" className="text-sm text-white/60 hover:text-white transition-colors">Sustainability</a></li>
              <li><a href="/blogs/journal" className="text-sm text-white/60 hover:text-white transition-colors">Journal</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest mb-4">Follow</h3>
            <ul className="space-y-2">
              <li><a href="https://instagram.com/sotf" target="_blank" rel="noopener noreferrer" className="text-sm text-white/60 hover:text-white transition-colors">Instagram</a></li>
              <li><a href="https://tiktok.com/@sotf" target="_blank" rel="noopener noreferrer" className="text-sm text-white/60 hover:text-white transition-colors">TikTok</a></li>
              <li><a href="https://youtube.com/@sotf" target="_blank" rel="noopener noreferrer" className="text-sm text-white/60 hover:text-white transition-colors">YouTube</a></li>
            </ul>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-white/10 py-6 px-4 lg:px-8">
        <div className="mx-auto max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/40">
            &copy; {new Date().getFullYear()} SOTF. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="/policies/privacy-policy" className="text-xs text-white/40 hover:text-white transition-colors">Privacy</a>
            <a href="/policies/terms-of-service" className="text-xs text-white/40 hover:text-white transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  )
}