// ChampionNavbar
// Source: https://www.champion.com/
// Category: navbars
// Converted to React + Tailwind from extracted HTML/CSS

export function ChampionNavbar() {
  return (
    <header className="sticky top-0 z-50 bg-white" style={{ fontFamily: "'Oswald', sans-serif" }}>
      {/* Announcement Bar */}
      <div className="bg-[#bd161c] text-white text-center py-2 px-4">
        <p className="text-[13px] font-medium tracking-[0.05em] uppercase">
          SPRING WARMUP EVENT: 40% OFF FLEECE, TEES &amp; MORE
        </p>
      </div>

      {/* Mobile Header */}
      <div className="md:hidden">
        <div className="flex items-center justify-between px-4 py-3 border-b border-black/5">
          <button className="w-[30px] h-5 flex items-center" aria-label="Open menu">
            <img
              src="//www.champion.com/cdn/shop/files/Icon.Searchburgerv3_square.svg?v=1750262434&width=30"
              alt="Menu"
              width={30}
              height={20}
            />
          </button>

          <a href="/" className="block">
            <img
              src="//www.champion.com/cdn/shop/files/champion-logo-blue.png?v=1740169510&width=350"
              alt="Champion"
              width={160}
              height={32}
              className="h-8 w-auto"
            />
          </a>

          <a href="/cart" className="flex items-center gap-1" aria-label="Cart">
            <svg viewBox="0 0 25 25" className="w-6 h-6" fill="currentColor">
              <path d="M5.058 23a2 2 0 1 0 4.001-.001A2 2 0 0 0 5.058 23zm12.079 0c0 1.104.896 2 2 2s1.942-.896 1.942-2-.838-2-1.942-2-2 .896-2 2zM0 1a1 1 0 0 0 1 1h1.078l.894 3.341L5.058 13c0 .072.034.134.042.204l-1.018 4.58A.997.997 0 0 0 5.058 19h16.71a1 1 0 0 0 0-2H6.306l.458-2.061c.1.017.19.061.294.061h12.31c1.104 0 1.712-.218 2.244-1.5l3.248-6.964C25.423 4.75 24.186 4 23.079 4H5.058c-.157 0-.292.054-.438.088L3.844.772A1 1 0 0 0 2.87 0H1a1 1 0 0 0-1 1zm5.098 5H22.93l-3.192 6.798c-.038.086-.07.147-.094.19-.067.006-.113.012-.277.012H7.058v-.198l-.038-.195L5.098 6z" />
            </svg>
            <span className="text-xs text-black/90">$0.00 (0)</span>
          </a>
        </div>
      </div>

      {/* Desktop Header */}
      <div className="hidden md:block border-b border-black/5">
        <div className="w-full px-6 lg:px-10">
          <div className="flex items-center h-[72px]">
            {/* Logo */}
            <a href="/" className="flex-shrink-0 mr-8">
              <img
                src="//www.champion.com/cdn/shop/files/champion-logo-blue.png?v=1740169510&width=350"
                alt="Champion"
                width={175}
                height={36}
                className="h-9 w-auto"
              />
            </a>

            {/* Navigation */}
            <nav className="flex items-center gap-6 lg:gap-8 flex-1 justify-center">
              {[
                { label: "New & Featured", href: "/collections/new-featured" },
                { label: "Men", href: "/collections/men" },
                { label: "Women", href: "/collections/women" },
                { label: "Kids", href: "/collections/kids" },
                { label: "Reverse Weave", href: "/collections/reverse-weave" },
                { label: "Sale", href: "/collections/all-sale" },
              ].map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-[13px] font-medium uppercase tracking-[0.08em] text-black hover:text-[#232d64] transition-colors whitespace-nowrap"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            {/* Utilities */}
            <div className="flex items-center gap-5 flex-shrink-0">
              <a href="/pages/search-results" aria-label="Search" className="text-black hover:text-[#232d64] transition-colors">
                <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <circle cx="11" cy="11" r="7" />
                  <path d="m21 21-4.35-4.35" strokeLinecap="round" />
                </svg>
              </a>

              <a href="/account" className="text-black hover:text-[#232d64] transition-colors" aria-label="Account">
                <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              </a>

              <a href="/cart" className="flex items-center gap-1.5 text-black hover:text-[#232d64] transition-colors" aria-label="Cart">
                <svg viewBox="0 0 25 25" className="w-5 h-5" fill="currentColor">
                  <path d="M5.058 23a2 2 0 1 0 4.001-.001A2 2 0 0 0 5.058 23zm12.079 0c0 1.104.896 2 2 2s1.942-.896 1.942-2-.838-2-1.942-2-2 .896-2 2zM0 1a1 1 0 0 0 1 1h1.078l.894 3.341L5.058 13c0 .072.034.134.042.204l-1.018 4.58A.997.997 0 0 0 5.058 19h16.71a1 1 0 0 0 0-2H6.306l.458-2.061c.1.017.19.061.294.061h12.31c1.104 0 1.712-.218 2.244-1.5l3.248-6.964C25.423 4.75 24.186 4 23.079 4H5.058c-.157 0-.292.054-.438.088L3.844.772A1 1 0 0 0 2.87 0H1a1 1 0 0 0-1 1zm5.098 5H22.93l-3.192 6.798c-.038.086-.07.147-.094.19-.067.006-.113.012-.277.012H7.058v-.198l-.038-.195L5.098 6z" />
                </svg>
                <span className="text-xs font-medium">$0.00 (0)</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
