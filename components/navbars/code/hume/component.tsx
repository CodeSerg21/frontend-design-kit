// HumeNavbar
// Source: https://www.hume.ai/
// Category: navbars
// Auto-extracted from production site

export function HumeNavbar() {
  return (
  <nav className="fixed top-0 z-50 w-full transition-colors duration-300 text-foreground" style={{"backgroundColor":"rgba(255, 249, 243, 0)","backdropFilter":"blur(0px)"}}>
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between" style={{"height":"64px"}}>
        <a className="flex items-center text-foreground transition-colors duration-300" href="/">
          <div style={{"transform":"none","transformOrigin":"0% 50% 0"}}>
            {/* SVG icon - 4484 bytes */}
          </div>
        </a>
        <nav className="hidden lg:flex items-center absolute left-1/2 -translate-x-1/2">
          <ul className="flex items-center gap-1" aria-orientation="horizontal">
            <li className="transition-opacity" style={{"opacity":"1"}}>
              <a className="px-3 py-2 text-sm font-mono uppercase text-foreground/80 hover:text-foreground transition-colors" href="/research">Research</a>
            </li>
            <li className="transition-opacity" style={{"opacity":"1"}}>
              <button className="flex items-center gap-1 px-3 py-2 text-sm font-mono uppercase text-foreground/80 hover:text-foreground transition-colors" type="button" aria-disabled="false" tabIndex="0" aria-expanded="false">
                Products
                <svg className="lucide lucide-chevron-down w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                </svg>
              </button>
            </li>
            <li className="transition-opacity" style={{"opacity":"1"}}>
              <button className="flex items-center gap-1 px-3 py-2 text-sm font-mono uppercase text-foreground/80 hover:text-foreground transition-colors" type="button" aria-disabled="false" tabIndex="0" aria-expanded="false">
                Developers
                <svg className="lucide lucide-chevron-down w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                </svg>
              </button>
            </li>
            <li className="transition-opacity" style={{"opacity":"1"}}>
              <button className="flex items-center gap-1 px-3 py-2 text-sm font-mono uppercase text-foreground/80 hover:text-foreground transition-colors" type="button" aria-disabled="false" tabIndex="0" aria-expanded="false">
                Resources
                <svg className="lucide lucide-chevron-down w-4 h-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                </svg>
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  </nav>
  )
}
