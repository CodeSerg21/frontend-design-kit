// LatitudeNavbar
// Source: https://www.latitude.sh/
// Category: navbars
// Auto-extracted from production site

export function LatitudeNavbar() {
  return (
  <header className="z-40 font-sans sticky top-0 dark">
    <div className="LayoutContainer relative h-header backdrop-saturate-[180%] dark:backdrop-saturate-0 backdrop-blur-[5px] dark:backdrop-blur-0 bg-background/90 border-b flex items-center transition-colors">
      <div className="w-full max-w-container mx-auto px-container lg:px-container">
        <nav className="relative z-10 flex-1 items-center justify-start hidden lg:block" aria-label="Main" dir="ltr">
          <div className="relative flex justify-between items-center md:min-h-0" aria-label="Main" itemtype="https://schema.org/SiteNavigationElement">
            <div className="md:mr-8">
              <a href="/">
                <span className="sr-only">Latitude.sh</span>
                {/* SVG icon - 9693 bytes */}
              </a>
            </div>
            <div style={{"position":"relative"}}>
              <ul className="m-0 p-0 group flex flex-1 list-none items-center justify-center" dir="ltr">
                <li>
                </li>
                <li>
                </li>
                <li>
                </li>
                <li>
                </li>
                <li>
                </li>
              </ul>
            </div>
            <div>
              <div style={{"position":"relative"}}>
                <ul className="m-0 p-0 group flex flex-1 list-none items-center justify-center gap-x-2" dir="ltr">
                </ul>
              </div>
            </div>
          </div>
          <div className="absolute left-0 top-full flex w-full justify-start">
          </div>
        </nav>
        <nav className="relative z-10 flex-1 lg:hidden flex justify-between items-center" aria-label="Main" dir="ltr">
          <div className="md:mr-8">
            <a href="/">
              <span className="sr-only">Latitude.sh</span>
              {/* SVG icon - 9693 bytes */}
            </a>
          </div>
          <div className="lg:hidden">
            <button className="size-8 bg-shining-pattern bg-center bg-no-repeat brightness-[25%] dark:brightness-100 transition-transform" width="25" height="25">
            </button>
          </div>
          <div className="absolute left-0 top-full flex w-full justify-start">
          </div>
        </nav>
      </div>
    </div>
  </header>
  )
}
