// KunziNavbar
// Source: https://www.kunzigroup.com/
// Category: navbars
// Style: Corporate Italian, clean logo left, inline nav center, language switcher right
// Tailwind-native — copy-paste ready

const navLinks = [
  { label: "Chi siamo", href: "/chi-siamo" },
  { label: "Brand", href: "/brand" },
  { label: "Corporate Gifts", href: "/corporate-gifts" },
  { label: "Rivenditori", href: "/rivenditori" },
  { label: "Shop", href: "https://shop.kunzigroup.com/", external: true },
  { label: "Contatti", href: "/contatti" },
]

export function KunziNavbar() {
  return (
    <header className="relative z-50 w-full bg-white">
      <div className="mx-auto max-w-7xl px-5 pt-6 pb-4 md:pt-8 md:pb-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="/" className="block flex-shrink-0">
            <img
              src="https://www.kunzigroup.com/hubfs/raw_assets/public/Dmep%20-%20Kunzi%202022%20Theme/dist/images/logo-kunzi.svg"
              alt="Kunzi Group"
              className="h-8 md:h-10 w-auto"
            />
          </a>

          {/* Desktop navigation */}
          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                {...(link.external ? { target: "_blank", rel: "noopener" } : {})}
                className="text-sm text-neutral-800 hover:text-black transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right section */}
          <div className="flex items-center gap-4">
            {/* Reserved area (desktop) */}
            <a
              href="https://knowledge.kunzigroup.com/"
              target="_blank"
              rel="noopener"
              className="hidden md:inline-block text-sm text-neutral-800 hover:text-black transition-colors"
            >
              Area riservata
            </a>

            {/* Language switcher */}
            <button
              type="button"
              className="flex items-center gap-1.5 text-sm text-neutral-800 hover:text-black transition-colors"
            >
              <img
                src="https://www.kunzigroup.com/hubfs/raw_assets/public/Dmep%20-%20Kunzi%202022%20Theme/dist/images/switcher-lang.svg"
                alt="Language"
                className="w-5 h-5"
              />
              <span className="uppercase">it</span>
            </button>

            {/* Mobile hamburger */}
            <button
              type="button"
              aria-label="Menu"
              className="lg:hidden flex flex-col justify-center gap-1.5 w-6 h-6"
            >
              <span className="block h-[2px] w-full bg-black rounded" />
              <span className="block h-[2px] w-full bg-black rounded" />
              <span className="block h-[2px] w-full bg-black rounded" />
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}
