// RelayNavbar
// Source: https://www.angellist.com/
// Category: navbars
// Auto-extracted from production site

export function RelayNavbar() {
  return (
  <header className="fixed left-0 top-0 z-999 h-header w-full bg-transparent text-surface-text-primary" style={{"opacity":"0","transform":"translateY(-20px)"}}>
    <a className="pointer-events-none absolute left-1 top-1 z-999 text-body-200 opacity-0 focus-visible:opacity-100" href="#maincontent">Skip to content</a>
    <div className="mx-auto w-full px-5 sm:px-9 md:px-10 xl:px-12 max-w-[1536px] relative flex h-header items-center justify-between">
      <a className="w-[82px] block relative z-20" href="/" aria-label="AngelList">
        {/* SVG icon - 6029 bytes */}
      </a>
      <nav className="absolute inset-x-0 z-10 hidden w-full justify-center md:flex" aria-label="Main" dir="ltr">
        <div style={{"position":"relative"}}>
          <ul className="mr-12 flex h-14 items-stretch rounded-full bg-card-primary px-2 lg:mr-0" dir="ltr">
            <li>
              <button className="group relative flex h-14 select-none items-center px-[18px] text-body-400 no-underline outline-none before:absolute before:inset-x-0 before:inset-y-1.5 before:rounded-full before:bg-cta-primary-bg before:opacity-0 data-[state=open]:text-cta-primary-text data-[state=open]:before:opacity-100" id="radix-_R_6k6brb_-trigger-1bff238ec663" aria-expanded="false" aria-controls="radix-_R_6k6brb_-content-1bff238ec663">
                <span className="relative flex items-center gap-1">
                  Products
                </span>
              </button>
            </li>
            <li>
              <button className="group relative flex h-14 select-none items-center px-[18px] text-body-400 no-underline outline-none before:absolute before:inset-x-0 before:inset-y-1.5 before:rounded-full before:bg-cta-primary-bg before:opacity-0 data-[state=open]:text-cta-primary-text data-[state=open]:before:opacity-100" id="radix-_R_6k6brb_-trigger-f8d0a67d7999" aria-expanded="false" aria-controls="radix-_R_6k6brb_-content-f8d0a67d7999">
                <span className="relative flex items-center gap-1">
                  Solutions
                </span>
              </button>
            </li>
            <li>
              <a className="group relative flex h-14 select-none items-center px-[18px] text-body-400 no-underline outline-none before:absolute before:inset-x-0 before:inset-y-1.5 before:rounded-full before:bg-cta-primary-bg before:opacity-0 hover:text-cta-primary-text focus-visible:text-cta-primary-text hover:before:opacity-100 focus-visible:before:opacity-100" href="/pricing/venture-funds">
                <span className="relative">Pricing</span>
              </a>
            </li>
            <li>
              <button className="group relative flex h-14 select-none items-center px-[18px] text-body-400 no-underline outline-none before:absolute before:inset-x-0 before:inset-y-1.5 before:rounded-full before:bg-cta-primary-bg before:opacity-0 data-[state=open]:text-cta-primary-text data-[state=open]:before:opacity-100" id="radix-_R_6k6brb_-trigger-666815f66df9" aria-expanded="false" aria-controls="radix-_R_6k6brb_-content-666815f66df9">
                <span className="relative flex items-center gap-1">
                  Resources
                </span>
              </button>
            </li>
          </ul>
        </div>
        <div className="absolute left-0 top-full flex w-full justify-center">
        </div>
      </nav>
      <div className="relative z-20 hidden shrink-0 justify-end gap-2 md:flex">
        <a className="[&_svg]:[stroke-width-2] inline-flex items-center justify-center gap-2 rounded-[4px] font-sans text-[1rem] leading-normal tracking-[-0.002em] no-underline transition-colors duration-200 hover:no-underline focus-visible:outline-1 focus-visible:ring-1 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-60 [&_svg]:pointer-events-none [&_svg]:size-5 [&_svg]:shrink-0 h-12 px-4 bg-transparent text-surface-text-primary hover:bg-black/10" target="_blank" href="https://venture.angellist.com/v/login">Sign in</a>
        <a className="[&_svg]:[stroke-width-2] inline-flex items-center justify-center gap-2 rounded-[4px] font-sans text-[1rem] leading-normal tracking-[-0.002em] no-underline transition-colors duration-200 hover:no-underline focus-visible:outline-1 focus-visible:ring-1 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-60 [&_svg]:pointer-events-none [&_svg]:size-5 [&_svg]:shrink-0 h-12 px-4 bg-raw-purple-2 text-raw-ink-1 hover:bg-cta-primary-bg hover:text-cta-primary-text focus-visible:bg-cta-primary-bg focus-visible:text-cta-primary-text active:bg-cta-primary-bg active:text-cta-primary-text" href="/contact">Contact sales</a>
      </div>
      <button className="[&_svg]:[stroke-width-2] inline-flex items-center justify-center gap-2 rounded-[4px] font-sans text-[1rem] leading-normal tracking-[-0.002em] no-underline transition-colors duration-200 hover:no-underline focus-visible:outline-1 focus-visible:ring-1 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-60 [&_svg]:pointer-events-none [&_svg]:size-5 [&_svg]:shrink-0 size-10 p-0 bg-transparent text-surface-text-primary hover:bg-black/10 translate-x-2 sm:translate-x-4 md:hidden" type="button" aria-haspopup="dialog" aria-expanded="false" aria-controls="radix-_R_ek6brb_">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20" stroke="currentColor" strokeWidth="1.25">
          <path d="M2 4h16M2 10h16M2 16h16">
          </path>
        </svg>
      </button>
    </div>
  </header>
  )
}
