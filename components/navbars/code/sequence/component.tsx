// SequenceNavbar
// Source: https://www.sequencehq.com/
// Category: navbars
// Auto-extracted from production site

export function SequenceNavbar() {
  return (
  <header className="sticky top-0 z-50 w-full border-b border-transparent bg-white bg-clip-padding backdrop-blur-[8px] backdrop-saturate-[1.2] transition-colors duration-200 data-[scrolled=true]:border-brand-gray-muted/[0.1]">
    <nav className="mx-auto hidden w-full max-w-7xl grid-cols-3 items-center justify-between px-[32px] py-4 text-sm/6 min-1080:grid" aria-label="Main">
      <a className="max-w-max" style={{"WebkitTouchCallout":"none"}} aria-label="Go to homepage" href="/">
        {/* SVG icon - 24326 bytes */}
      </a>
      <nav className="max-w-max justify-self-center" aria-label="Main" dir="ltr">
        <div style={{"position":"relative"}}>
          <ul className="flex items-center gap-2 text-brand-gray-dark" dir="ltr">
            <li className="relative">
              <button className="group flex h-8 items-center gap-2 rounded-full pl-3.5 pr-2 leading-none text-brand-gray-dark opacity-80 transition duration-100 ease-out-quad hover:bg-brand-off-white hover:opacity-100 active:scale-[0.98] data-[state=open]:bg-brand-off-white data-[state=open]:opacity-100" id="radix-_R_1652ivb_-trigger-products" aria-expanded="false" aria-controls="radix-_R_1652ivb_-content-products">
                Product
                <svg className="size-4 opacity-70 transition-transform duration-100 ease-out-quad group-hover:rotate-180 group-data-[state=open]:rotate-180" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                </svg>
              </button>
            </li>
            <li className="relative">
              <a className="flex h-8 items-center rounded-full px-3.5 leading-none text-brand-gray-dark opacity-80 transition duration-100 ease-out-quad hover:bg-brand-off-white hover:opacity-100 active:scale-[0.98]" href="/customers">Customers</a>
            </li>
            <li>
              <a className="flex h-8 items-center rounded-full px-3.5 leading-none text-brand-gray-dark opacity-80 transition duration-100 ease-out-quad hover:bg-brand-off-white hover:opacity-100 active:scale-[0.98]" href="https://docs.sequencehq.com/getting-started/overview" target="_blank" rel="noreferrer">
                Docs
                <span className="sr-only">(opens in new tab)</span>
              </a>
            </li>
            <li className="relative">
              <a className="flex h-8 items-center rounded-full px-3.5 leading-none text-brand-gray-dark opacity-80 transition duration-100 ease-out-quad hover:bg-brand-off-white hover:opacity-100 active:scale-[0.98]" href="/pricing">Pricing</a>
            </li>
            <li className="relative">
              <button className="group flex h-8 items-center gap-2 rounded-full pl-3.5 pr-2 leading-none text-brand-gray-dark opacity-80 transition duration-100 ease-out-quad hover:bg-brand-off-white hover:opacity-100 active:scale-[0.98] data-[state=open]:bg-brand-off-white data-[state=open]:opacity-100" id="radix-_R_1652ivb_-trigger-resources" aria-expanded="false" aria-controls="radix-_R_1652ivb_-content-resources">
                Resources
                <svg className="size-4 opacity-70 transition-transform duration-100 ease-out-quad group-hover:rotate-180 group-data-[state=open]:rotate-180" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                </svg>
              </button>
            </li>
          </ul>
        </div>
        <div className="pointer-events-none absolute left-1/2 top-0 w-screen -translate-x-1/2 pt-[56px] [perspective:2000px]">
        </div>
      </nav>
      <div className="group flex items-center justify-items-end gap-2 justify-self-end">
        <a className="group flex h-8 animate-fade-in items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 leading-none text-brand-gray-dark/80 transition duration-100 ease-out-quad [--duration:200ms] hover:bg-brand-off-white hover:text-brand-gray-dark active:scale-[0.98]" href="https://dashboard.sequencehq.com/">Sign in</a>
        <a className="contents" href="/book-a-demo">
          <button className="whitespace-nowrap text-sm leading-none focus:outline-none focus-visible:ring-offset-1 rounded-[20px] bg-[hsl(0,0%,25%)] text-white transition-[background-color,transform,border-radius] ease-out will-change-transform hover:bg-[hsl(0,0%,15%)] active:scale-[0.98] active:rounded-2xl active:bg-[hsl(0,0%,10%)] px-3 py-2.5">Book demo</button>
        </a>
      </div>
    </nav>
    <div className="relative mx-auto flex w-full max-w-7xl items-center justify-between bg-white px-6 py-4 text-sm/6 min-1080:hidden">
      <a className="max-w-max" aria-label="Go to homepage" href="/">
        {/* SVG icon - 15172 bytes */}
      </a>
    </div>
  </header>
  )
}
