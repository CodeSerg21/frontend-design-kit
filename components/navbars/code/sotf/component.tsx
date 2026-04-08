// SotfNavbar
// Source: https://www.sotf.com/
// Category: navbars
// Style: Minimal dark athletic brand, uppercase wordmark, icon nav
// Note: Original extraction hit Cloudflare block — reconstructed from brand reference
// Tailwind-native — copy-paste ready

export function SotfNavbar() {
  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-gray-100">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 lg:px-8">
        {/* Left — hamburger + search */}
        <div className="flex items-center gap-4">
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center lg:hidden"
            aria-label="Open menu"
          >
            <svg width="20" height="14" viewBox="0 0 20 14" fill="none" aria-hidden="true">
              <path d="M0 0h20v2H0zM0 6h20v2H0zM0 12h20v2H0z" fill="currentColor" />
            </svg>
          </button>
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center"
            aria-label="Search"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </button>
        </div>

        {/* Center — desktop nav + logo */}
        <div className="flex items-center gap-8">
          <nav className="hidden lg:flex items-center gap-6" aria-label="Main navigation">
            <a href="/collections/new" className="text-xs font-semibold uppercase tracking-widest text-black hover:text-gray-500 transition-colors">
              New
            </a>
            <a href="/collections/all" className="text-xs font-semibold uppercase tracking-widest text-black hover:text-gray-500 transition-colors">
              Shop
            </a>
          </nav>

          <a href="/" className="flex-shrink-0" aria-label="SOTF home">
            <span className="text-xl font-black uppercase tracking-[0.2em] text-black">
              SOTF
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-6" aria-label="Secondary navigation">
            <a href="/pages/about" className="text-xs font-semibold uppercase tracking-widest text-black hover:text-gray-500 transition-colors">
              About
            </a>
            <a href="/pages/contact" className="text-xs font-semibold uppercase tracking-widest text-black hover:text-gray-500 transition-colors">
              Contact
            </a>
          </nav>
        </div>

        {/* Right — account + cart */}
        <div className="flex items-center gap-4">
          <a href="/account" className="flex h-10 w-10 items-center justify-center" aria-label="Account">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          </a>
          <a href="/cart" className="relative flex h-10 w-10 items-center justify-center" aria-label="Cart">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
          </a>
        </div>
      </div>
    </header>
  )
}