// NewStudioNavbar
// Source: https://www.new.studio/
// Category: navbars
// Auto-extracted from production site

export function NewStudioNavbar() {
  return (
  <header className="custom-flex-grid fixed top-5 left-1/2 z-50 container w-full -translate-x-1/2 justify-center">
    <nav className="span bg-light-gray/60 relative rounded-lg shadow-[0_0_60px_0_rgba(255,255,255,0.3)_inset,0_0_60px_0_rgba(255,255,255,0.3)_inset,0_4px_20px_0_rgba(0,0,20,0.2)] ring-2 ring-white/30 backdrop-blur-lg [--span:12]">
      <button className="flex w-full h-14 items-center justify-between px-4 sm:px-6">
        <a className="block w-22" aria-label="Home" href="/">
          <span className="wrapper">
            {/* SVG icon - 3732 bytes */}
          </span>
        </a>
        <div className="relative flex items-center gap-6">
          <a className="w-fit block nav-hide" href="/work">
            <span className="wrapper">Case Studies</span>
          </a>
          <a className="w-fit block nav-hide" href="/approach">
            <span className="wrapper">Approach</span>
          </a>
          <a className="w-fit block nav-hide" href="/insights">
            <span className="wrapper">Insights</span>
          </a>
          <a className="w-fit block nav-hide" href="/contact">
            <span className="wrapper">Contact</span>
          </a>
          <div className="absolute right-0 h-7 w-7 origin-right scale-x-0 cursor-pointer flex-col items-center justify-center gap-1.5 p-1">
            <span className="bg-foreground block h-0.5 w-full transition-all duration-300 ease-in-out ">
            </span>
            <span className="bg-foreground block h-0.5 w-full transition-all duration-300 ease-in-out ">
            </span>
          </div>
        </div>
      </button>
      <aside className="grid grid-rows-[0fr]" aria-hidden="true" inert>
        <div className="flex flex-col gap-8 overflow-hidden px-4 sm:px-6">
          <div className="mt-4 flex flex-col gap-2 sm:gap-1">
            <p className="caption text-dark-gray nav-menu-item">Menu</p>
            <div className="flex flex-col gap-0">
              <a className="h3 nav-menu-item hidden w-fit cursor-pointer sm:block" href="/work">
                <span className="wrapper">Case Studies</span>
              </a>
              <a className="nav-menu-item block w-fit cursor-pointer text-(length:--font-size-h2) leading-(--font-leading-h2) sm:hidden" href="/work">
                <span className="wrapper">Case Studies</span>
              </a>
              <a className="h3 nav-menu-item hidden w-fit cursor-pointer sm:block" href="/approach">
                <span className="wrapper">Approach</span>
              </a>
              <a className="nav-menu-item block w-fit cursor-pointer text-(length:--font-size-h2) leading-(--font-leading-h2) sm:hidden" href="/approach">
                <span className="wrapper">Approach</span>
              </a>
              <a className="h3 nav-menu-item hidden w-fit cursor-pointer sm:block" href="/insights">
                <span className="wrapper">Insights</span>
              </a>
              <a className="nav-menu-item block w-fit cursor-pointer text-(length:--font-size-h2) leading-(--font-leading-h2) sm:hidden" href="/insights">
                <span className="wrapper">Insights</span>
              </a>
              <a className="h3 nav-menu-item hidden w-fit cursor-pointer sm:block" href="/contact">
                <span className="wrapper">Contact</span>
              </a>
              <a className="nav-menu-item block w-fit cursor-pointer text-(length:--font-size-h2) leading-(--font-leading-h2) sm:hidden" href="/contact">
                <span className="wrapper">Contact</span>
              </a>
            </div>
          </div>
          <div className="mb-4 flex justify-between sm:mb-6">
            <div className="flex flex-col gap-2 sm:gap-1">
              <p className="caption text-dark-gray nav-menu-item">Visit</p>
              <a className="w-fit block [&>.wrapper]:transition-opacity [&>.wrapper]:hover:opacity-40 p2 nav-menu-item" target="_blank" rel="noopener noreferrer" href="https://maps.app.goo.gl/viig1nF1h1BKwkhWA">
                <span className="wrapper">
                </span>
              </a>
            </div>
            <div className="flex flex-col gap-2 sm:gap-1">
              <p className="caption text-dark-gray nav-menu-item">Work With Us</p>
              <div className="flex flex-col">
                <a className="w-fit block [&>.wrapper]:transition-opacity [&>.wrapper]:hover:opacity-40 p2 nav-menu-item" target="_blank" rel="noopener noreferrer" href="mailto:hello@new.studio">
                </a>
                <a className="w-fit block [&>.wrapper]:transition-opacity [&>.wrapper]:hover:opacity-40 p2 nav-menu-item" target="_blank" rel="noopener noreferrer" href="https://book.new.studio/#/newstudio">
                </a>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </nav>
  </header>
  )
}
