// RobinSpielmannNavbar
// Source: https://www.iamrob.in/
// Category: navbars
// Auto-extracted from production site

export function RobinSpielmannNavbar() {
  return (
  <header className="sticky top-0 z-30 mt-4 md:mt-8 border-border bg-surface" id="site-header">
    <div className="px-4 md:px-8 lg-with-padding:px-0 max-w-5xl mx-auto w-full">
      <div className="flex items-center justify-between h-16">
        <a className="text-md font-bold hover:text-neutral-500 transition-colors hover:italic min-w-24" href="/" id="site-logo">
          <p className="leading-none">
            i
            <span className="logo-space w-1 inline-block">
            </span>
            am
          </p>
          <p className="logo-robin leading-none -mt-1.5 ml-5">robin</p>
        </a>
        <nav className="hidden md:flex items-center gap-6">
          <div className="group relative">
            <button className="flex items-center gap-1 py-2 hover:text-neutral-500 transition-colors cursor-pointer text-sm uppercase tracking-wide">
              Media logs
              <svg className="transition-transform group-hover:rotate-180" width="16" height="16">
                <symbol id="ai:ph:caret-down-bold" viewBox="0 0 256 256">
                </symbol>
                <use href="#ai:ph:caret-down-bold">
                </use>
              </svg>
            </button>
            <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 absolute z-50 top-full left-1/2 -translate-x-1/2 pt-2 transition-all duration-200">
              <div className="bg-surface rounded-xl shadow-lg border border-border p-2 min-w-48">
                <a className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-surface-raised transition-colors" href="/books">
                </a>
                <a className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-surface-raised transition-colors" href="/movies">
                </a>
                <a className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-surface-raised transition-colors" href="/series">
                </a>
                <a className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-surface-raised transition-colors" href="/music">
                </a>
              </div>
            </div>
          </div>
          <a className="flex items-center gap-1 py-2 text-sm uppercase tracking-wide hover:text-neutral-500 transition-colors" href="/bookmarks">Bookmarks</a>
          <a className="flex items-center gap-1 py-2 text-sm uppercase tracking-wide hover:text-neutral-500 transition-colors" href="/postcards">Postcards</a>
          <a className="flex items-center gap-1 py-2 text-sm uppercase tracking-wide hover:text-neutral-500 transition-colors" href="/garden">Garden</a>
          <a className="flex items-center gap-1 py-2 text-sm uppercase tracking-wide hover:text-neutral-500 transition-colors" href="/blog">Blog</a>
          <a className="flex items-center gap-1 py-2 text-sm uppercase tracking-wide hover:text-neutral-500 transition-colors" href="https://robins.photos" target="_blank" rel="noopener noreferrer">
            Photos
            <svg width="12" height="12">
              <symbol id="ai:ph:arrow-up-right-bold" viewBox="0 0 256 256">
                <path fill="currentColor" d="M204 64v104a12 12 0 0 1-24 0V93L72.49 200.49a12 12 0 0 1-17-17L163 76H88a12 12 0 0 1 0-24h104a12 12 0 0 1 12 12">
                </path>
              </symbol>
              <use href="#ai:ph:arrow-up-right-bold">
              </use>
            </svg>
          </a>
        </nav>
        <div className="hidden md:flex items-center gap-0.5 relative" id="header-icons">
          <div>
            <details className="relative" id="rss-dropdown">
              <summary className="p-2 cursor-pointer list-none hover:text-neutral-500 transition-colors" aria-label="RSS Feeds" title="Subscribe to RSS">
                <svg width="18" height="18">
                </svg>
              </summary>
              <div className="absolute right-0 mt-2 w-64 z-50 bg-surface rounded-xl shadow-lg border border-border p-2">
                <div className="px-3 py-2 border-b border-border mb-1">
                </div>
                <div className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-surface-raised transition-colors">
                </div>
                <div className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-surface-raised transition-colors">
                </div>
              </div>
            </details>
          </div>
          <div>
            <details className="relative" id="email-dropdown">
              <summary className="p-2 cursor-pointer list-none hover:text-neutral-500 transition-colors" aria-label="Contact" title="Contact via email">
                <svg className="-rotate-32" width="17" height="17">
                </svg>
              </summary>
              <div className="absolute right-0 mt-2 w-64 z-50 bg-surface rounded-xl shadow-lg border border-border p-2">
                <div className="px-3 py-2 border-b border-border mb-1">
                </div>
                <div className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-surface-raised transition-colors">
                </div>
                <div className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-surface-raised transition-colors">
                </div>
                <div className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-surface-raised transition-colors">
                </div>
              </div>
            </details>
          </div>
          <div>
            <button className="p-2 cursor-pointer hover:text-neutral-500 transition-colors" id="theme-switcher" aria-label="Toggle theme">
              <svg className="theme-icon" width="18" height="18">
                <symbol id="ai:ph:circle-half-fill" viewBox="0 0 256 256">
                </symbol>
                <use href="#ai:ph:circle-half-fill">
                </use>
              </svg>
              <svg className="theme-icon hidden rotate-180" width="18" height="18" viewBox="0 0 256 256">
                <use href="#ai:ph:circle-half-fill">
                </use>
              </svg>
            </button>
          </div>
          <div className="annotation" id="header-annotation">
            <p className="annotation-text">
              don't be a
              <br />
              stranger :)
            </p>
            <svg className="annotation-arrow" width="1.82em" height="1em">
              <symbol id="ai:local:arrow-scribble" viewBox="0 0 178 98">
                <path fill="currentColor" d="M164.468.072a5 5 0 0 1 5.772 4.086l7.586 44.356a5 5 0 0 1-9.857 1.686l-6.743-39.428-39.428 6.744a5 5 0 0 1-1.686-9.857zm4.924 7.818L142.06 46.5l-8.162-5.777L161.23 2.112zM142.06 46.5C110.113 91.63 51.685 109.436 0 89.793l3.552-9.348c47.424 18.024 101.034 1.687 130.346-39.72z">
                </path>
              </symbol>
              <use href="#ai:local:arrow-scribble">
              </use>
            </svg>
          </div>
        </div>
      </div>
    </div>
  </header>
  )
}
