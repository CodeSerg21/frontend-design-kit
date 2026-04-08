// ReevoNavbar
// Source: https://reevo.ai
// Category: navbars
// Auto-extracted from production site

export function ReevoNavbar() {
  return (
  <header className="bg-background sticky top-0 right-0 left-0 z-50">
    <div className="relative">
      <div className="w-full px-6 sm:px-8 md:px-10 lg:px-12">
        <div className="w-full mx-auto max-w-[1400px]">
          <div className="flex h-[var(--nav-height-mobile)] items-center justify-between md:h-[var(--nav-height-desktop)]">
            <div className="flex min-w-0 flex-1">
              <span style={{"WebkitTouchCallout":"none"}}>
                <a className="touch" aria-label="Back to home" href="/">
                </a>
              </span>
            </div>
            <div className="max-lg:hidden">
              <nav aria-label="Main" dir="ltr">
                <div style={{"position":"relative"}}>
                </div>
              </nav>
            </div>
            <div className="flex min-w-0 flex-1 items-center justify-end gap-2 md:gap-2">
              <a className="inline-flex relative items-center cursor-pointer whitespace-nowrap font-medium transition-all duration-200 disabled:pointer-events-none disabled:opacity-50 shrink-0 text-secondary-foreground bg-transparent border border-secondary-foreground hover:bg-secondary-foreground/10 h-[var(--button-height-sm)] px-3 gap-1 justify-center text-xs rounded-[4px] max-lg:hidden" href="http://app.reevo.ai" target="_blank">Log in</a>
              <a className="inline-flex relative items-center cursor-pointer whitespace-nowrap font-medium transition-all duration-200 disabled:pointer-events-none disabled:opacity-50 shrink-0 bg-primary text-primary-foreground hover:opacity-80 h-[var(--button-height-sm)] px-3 gap-1 justify-center text-xs rounded-[4px]" href="/get-started">Get started</a>
              <div className="lg:hidden">
                <button className="inline-flex relative items-center cursor-pointer whitespace-nowrap font-medium transition-all duration-200 disabled:pointer-events-none disabled:opacity-50 shrink-0 text-secondary-foreground bg-transparent border border-secondary-foreground hover:bg-secondary-foreground/10 h-[var(--button-height-sm)] px-3 gap-1 justify-center text-xs rounded-[4px] min-w-[74px]" type="button" aria-haspopup="dialog" aria-expanded="false" aria-controls="radix-:Rfdlb:">
                  Menu
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </header>
  )
}
