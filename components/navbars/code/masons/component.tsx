// MasonsNavbar
// Source: https://www.masons.it/
// Category: navbars
// Style: Italian fashion, minimal header with centered logo, sticky, mobile drawer
// Tailwind-native — copy-paste ready

export function MasonsNavbar() {
  return (
    <header className="sticky top-0 z-50 w-full bg-white">
      <div className="flex items-center justify-between px-4 py-3 lg:px-8">
        {/* Left — mobile menu + desktop nav */}
        <div className="flex items-center gap-6">
          {/* Mobile menu toggle */}
          <button
            className="lg:hidden flex flex-col gap-[5px] p-1"
            aria-label="Menu"
          >
            <span className="block h-px w-5 bg-black" />
            <span className="block h-px w-5 bg-black" />
            <span className="block h-px w-5 bg-black" />
          </button>

          {/* Desktop nav links */}
          <nav className="hidden lg:flex items-center gap-6">
            <div className="group relative">
              <a href="/collections/spring-summer-uomo" className="text-xs uppercase tracking-widest text-black hover:opacity-70 transition-opacity">
                Estate 2026 Uomo
              </a>
              {/* Mega menu dropdown */}
              <div className="absolute left-0 top-full hidden group-hover:block bg-white border-t border-gray-100 shadow-sm p-6 min-w-[280px] z-50">
                <ul className="space-y-2 text-sm">
                  <li><a href="/collections/spring-summer-uomo" className="hover:opacity-70">Vedi tutto</a></li>
                  <li><a href="/collections/nuovi-arrivi-uomo" className="hover:opacity-70">Nuovi Arrivi</a></li>
                  <li><a href="/collections/pantaloni-estivi-uomo" className="hover:opacity-70">Pantaloni</a></li>
                  <li><a href="/collections/bermuda-uomo-estivi" className="hover:opacity-70">Bermuda</a></li>
                  <li><a href="/collections/blazer-uomo-estivi" className="hover:opacity-70">Blazer</a></li>
                  <li><a href="/collections/completi-uomo-estivi" className="hover:opacity-70">Completi</a></li>
                  <li><a href="/collections/giacche-uomo-estive" className="hover:opacity-70">Giubbotti</a></li>
                  <li><a href="/collections/camicie-uomo-estive" className="hover:opacity-70">Camicie</a></li>
                </ul>
              </div>
            </div>
            <div className="group relative">
              <a href="/collections/spring-summer-donna" className="text-xs uppercase tracking-widest text-black hover:opacity-70 transition-opacity">
                Estate 2026 Donna
              </a>
              <div className="absolute left-0 top-full hidden group-hover:block bg-white border-t border-gray-100 shadow-sm p-6 min-w-[280px] z-50">
                <ul className="space-y-2 text-sm">
                  <li><a href="/collections/spring-summer-donna" className="hover:opacity-70">Vedi tutto</a></li>
                  <li><a href="/collections/nuovi-arrivi-donna" className="hover:opacity-70">Nuovi Arrivi</a></li>
                  <li><a href="/collections/pantaloni-estate-donna" className="hover:opacity-70">Pantaloni</a></li>
                  <li><a href="/collections/bermuda-donna" className="hover:opacity-70">Shorts</a></li>
                  <li><a href="/collections/completi-donna-estivi" className="hover:opacity-70">Completi</a></li>
                  <li><a href="/collections/giacche-donna-estive-1" className="hover:opacity-70">Giubbotti</a></li>
                  <li><a href="/collections/camicie-donna-estive" className="hover:opacity-70">Camicie</a></li>
                </ul>
              </div>
            </div>
          </nav>
        </div>

        {/* Center — logo */}
        <a href="/" className="absolute left-1/2 -translate-x-1/2">
          <img
            src="//masons.it/cdn/shop/files/masons-clothing-logo-text.png?height=100&v=1768898312"
            alt="Mason's"
            className="h-6 w-auto lg:h-8"
            srcSet="//masons.it/cdn/shop/files/masons-clothing-logo-text.png?height=100&v=1768898312 1x, //masons.it/cdn/shop/files/masons-clothing-logo-text.png?height=200&v=1768898312 2x, //masons.it/cdn/shop/files/masons-clothing-logo-text.png?height=300&v=1768898312 3x"
          />
        </a>

        {/* Right — actions */}
        <div className="flex items-center gap-4">
          {/* Search */}
          <button className="text-xs uppercase tracking-widest text-black hover:opacity-70 transition-opacity hidden lg:inline-block" aria-label="Cerca">
            Cerca
          </button>
          <button className="lg:hidden p-1" aria-label="Cerca">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <line x1="13.07" y1="12.45" x2="16.76" y2="16.45" stroke="currentColor" />
              <circle cx="9.44" cy="8.44" r="4.94" stroke="currentColor" />
            </svg>
          </button>

          {/* Account */}
          <button className="hidden lg:inline-block p-1" aria-label="Account">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="10" cy="7" r="3" stroke="currentColor" />
              <path d="M4 17c0-3.3 2.7-6 6-6s6 2.7 6 6" stroke="currentColor" fill="none" />
            </svg>
          </button>

          {/* Cart */}
          <button className="p-1 relative" aria-label="Carrello">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M6 6h8l1 10H5L6 6z" stroke="currentColor" fill="none" />
              <path d="M8 6V4a2 2 0 0 1 4 0v2" stroke="currentColor" fill="none" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  )
}
