// ReorcNavbar
// Source: https://reorc.com/
// Category: navbars
// Auto-extracted from production site

export function ReorcNavbar() {
  return (
  <nav className="fixed left-0 right-0 top-0 z-50 transition-colors duration-300 bg-transparent [&_.nav-link]:text-white [&_.nav-logo]:text-white [&_.nav-link-hover]:hover:bg-white/10">
    <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-14 max-md:px-5">
      <div className="flex items-center gap-6">
        <a className="nav-logo flex items-center" href="/en">
          <img className="h-11" src="/assets/logos/Secondary_monochrome_TransparentBG.avif" alt="ReOrc" />
        </a>
        <div className="hidden items-center gap-0.5 lg:flex">
          <a className="nav-link rounded-lg px-3.5 py-2 text-[18px] font-bold text-gray-700 transition-all nav-link-hover" href="/en">Home</a>
          <div className="group relative">
            <button className="nav-link flex items-center gap-1 rounded-lg px-3.5 py-2 text-[18px] font-bold text-gray-700 transition-all nav-link-hover">
              Solutions
              <svg className="h-3.5 w-3.5 transition-transform group-hover:rotate-180" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 6l4 4 4-4">
                </path>
              </svg>
            </button>
            <div className="invisible absolute left-1/2 top-[calc(100%+8px)] w-[700px] -translate-x-1/3 rounded-2xl border border-gray-200 bg-white opacity-0 shadow-[0_16px_48px_rgba(0,0,0,0.12)] transition-all group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 translate-y-2">
              <div className="grid grid-cols-[1fr_1.2fr]">
                <div className="p-6 border-r border-gray-100">
                </div>
                <div className="p-3">
                </div>
              </div>
            </div>
          </div>
          <a className="nav-link rounded-lg px-3.5 py-2 text-[18px] font-bold text-gray-700 transition-all nav-link-hover" href="/en/company">About Us</a>
          <div className="group relative">
            <button className="nav-link flex items-center gap-1 rounded-lg px-3.5 py-2 text-[18px] font-bold text-gray-700 transition-all nav-link-hover">
              Resources
              <svg className="h-3.5 w-3.5 transition-transform group-hover:rotate-180" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 6l4 4 4-4">
                </path>
              </svg>
            </button>
            <div className="invisible absolute left-0 top-[calc(100%+8px)] w-[320px] rounded-2xl border border-gray-200 bg-white p-2 opacity-0 shadow-[0_16px_48px_rgba(0,0,0,0.12)] transition-all group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 translate-y-2">
              <a className="group/item flex items-start gap-3.5 rounded-xl px-3.5 py-3 transition-colors hover:bg-gray-50" href="/en/blog">
                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-light text-blue transition-colors group-hover/item:bg-blue group-hover/item:text-white">
                </div>
                <div>
                </div>
              </a>
              <a className="group/item flex items-start gap-3.5 rounded-xl px-3.5 py-3 transition-colors hover:bg-gray-50" href="https://docs.reorc.com/" target="_blank" rel="noopener noreferrer">
                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-light text-blue transition-colors group-hover/item:bg-blue group-hover/item:text-white">
                </div>
                <div>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="hidden items-center gap-2 lg:flex">
        <div className="group relative">
          <button className="nav-link nav-link-hover flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-[18px] font-bold text-gray-700 transition-all">
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="12" cy="12" r="10">
              </circle>
              <path d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10A15.3 15.3 0 0112 2z">
              </path>
            </svg>
            EN
            <svg className="h-3.5 w-3.5" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 6l4 4 4-4">
              </path>
            </svg>
          </button>
          <div className="invisible absolute right-0 top-[calc(100%+8px)] min-w-[160px] rounded-xl border border-gray-200 bg-white p-1.5 opacity-0 shadow-dropdown transition-all group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 translate-y-1.5">
            <button className="block w-full rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-colors bg-blue-light text-blue">English</button>
            <button className="block w-full rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-colors text-gray-600 hover:bg-blue-light hover:text-blue">Tiếng Việt</button>
            <button className="block w-full rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-colors text-gray-600 hover:bg-blue-light hover:text-blue">Bahasa</button>
          </div>
        </div>
        <a className="rounded-lg bg-[rgb(16,98,254)] px-5 py-2.5 text-[18px] font-bold text-white transition-opacity hover:opacity-85" href="/en/contact">Book a call</a>
      </div>
      <button className="lg:hidden" aria-label="Menu">
        <div className="flex flex-col gap-[5px]">
          <span className="block h-0.5 w-[22px] rounded-sm bg-current transition-transform ">
          </span>
          <span className="block h-0.5 w-[22px] rounded-sm bg-current transition-opacity ">
          </span>
          <span className="block h-0.5 w-[22px] rounded-sm bg-current transition-transform ">
          </span>
        </div>
      </button>
    </div>
  </nav>
  )
}
