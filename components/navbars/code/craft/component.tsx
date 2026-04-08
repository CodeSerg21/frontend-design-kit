// CraftNavbar
// Source: https://www.craft.do/
// Category: navbars
// Auto-extracted from production site

export function CraftNavbar() {
  return (
  <header className="fixed right-0 left-0 z-50 navigation-width rounded-[64px] glass-border-3xl glass-button-shadow glass-background transition-[backdrop-filter] duration-100 ease-in-out backdrop-blur-xs top-[24px] md:top-[32px]" style={{"borderRadius":"26px"}} id="mobile-header-content">
    <div className="flex flex-col font-sans">
      <div className="flex h-[52px] items-center justify-between py-2 pr-2 pl-4">
        <div className="flex items-center gap-2">
          <a className="flex rounded-full p-1 text-black" aria-label="Craft Logo" href="/">
            <svg className="text-black transition-colors duration-300" width="100" height="20" viewBox="0 0 1071 200" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M200.328 0C200.328 54.7968 156.254 99.2999 101.621 99.9922L100.328 100C155.557 100 200.328 144.772 200.328 200H100.328C45.0997 200 0.328127 155.228 0.328125 100C0.328128 44.7715 45.0997 3.00765e-07 100.328 0H200.328Z" fill="currentColor">
              </path>
              <path d="M340.328 0C378.988 1.68988e-06 410.328 31.3401 410.328 70L410.322 70.9043C409.838 109.147 378.686 140 340.328 140L400.328 200H230.328V0H340.328Z" fill="currentColor">
              </path>
              <path d="M531.621 0.0078125C586.254 0.70008 630.328 45.2032 630.328 100V200H610.328C577.616 200 548.573 184.292 530.328 160.008C512.324 183.971 483.805 199.584 451.621 199.992L450.328 200H430.328V100C430.328 44.7715 475.1 0 530.328 0L531.621 0.0078125Z" fill="currentColor">
              </path>
              <path d="M845.328 0C845.328 39.7678 822.114 74.1124 788.498 90.2256C804.959 104.878 815.328 126.228 815.328 150H745.328V200H665.328V0H845.328Z" fill="currentColor">
              </path>
              <path d="M1070.33 120C1047.82 120 1027.04 112.561 1010.33 100.007V200H930.328V100.007C913.615 112.561 892.84 120 870.328 120V0H1070.33V120Z" fill="currentColor">
              </path>
            </svg>
          </a>
        </div>
        <nav className="hidden items-center gap-5 md:flex" aria-label="Main navigation">
          <ul className="flex items-center gap-4">
            <li>
              <button className="small transition-colors duration-200 cursor-pointer text-[16px] focus-visible:rounded-full focus-visible:ring-[2px] focus-visible:ring-white focus-visible:outline-none text-black-900" aria-expanded="false" aria-controls="header-product-menu">Product</button>
            </li>
            <li className="hidden lg:block">
              <a className="small transition-colors duration-200 cursor-pointer text-[16px] focus-visible:rounded-full focus-visible:ring-[2px] focus-visible:ring-white focus-visible:outline-none text-black-900" href="/imagine">Imagine</a>
            </li>
            <li>
              <button className="small transition-colors duration-200 cursor-pointer text-[16px] focus-visible:rounded-full focus-visible:ring-[2px] focus-visible:ring-white focus-visible:outline-none text-black-900" aria-expanded="false" aria-controls="header-community-menu">Community</button>
            </li>
            <li>
              <a className="small transition-colors duration-200 cursor-pointer text-[16px] focus-visible:rounded-full focus-visible:ring-[2px] focus-visible:ring-white focus-visible:outline-none text-black-900" href="/pricing">Pricing</a>
            </li>
            <li className="hidden lg:block">
              <a className="small transition-colors duration-200 cursor-pointer text-[16px] focus-visible:rounded-full focus-visible:ring-[2px] focus-visible:ring-white focus-visible:outline-none text-black-900" href="/learn">Learn</a>
            </li>
            <li>
              <a className="small transition-colors duration-200 cursor-pointer text-[16px] focus-visible:rounded-full focus-visible:ring-[2px] focus-visible:ring-white focus-visible:outline-none text-black-900 plausible-event-name=click_link_download_header" href="/download">Download</a>
            </li>
          </ul>
        </nav>
        <nav className="hidden items-center gap-4 md:flex" aria-label="Main navigation">
          <ul className="flex items-center gap-3">
            <li>
              <a className="small hidden transition-colors duration-200 md:block cursor-pointer text-[16px] focus-visible:rounded-full focus-visible:ring-[2px] focus-visible:ring-white focus-visible:outline-none text-black-900 plausible-event-name=click_link_login_header" target="_blank" href="https://docs.craft.do/?ref=msite">Log in</a>
            </li>
            <li>
              <a className="inline-flex items-center justify-center rounded-full whitespace-nowrap transition-all duration-200 disabled:pointer-events-none disabled:opacity-50 group bg-black text-white hover:bg-black-700 shadow-sm font-medium w-fit py-2 h-[36px] px-[14px] plausible-event-name=click_link_download_play_store" href="/download">
                <span>Try Craft Free</span>
              </a>
            </li>
          </ul>
        </nav>
        <div className="flex items-center gap-2 pr-3 md:hidden">
          <a className="inline-flex items-center justify-center rounded-full whitespace-nowrap transition-all duration-200 disabled:pointer-events-none disabled:opacity-50 group bg-black text-white hover:bg-black-700 shadow-sm font-medium w-fit py-2 h-[36px] px-[15.2px] text-[13px] plausible-event-name=click_link_download_cta_header" href="/download">
            <span>Try Craft Free</span>
          </a>
          <button className="small text-black-900 hover:text-black-900 transition-colors duration-200">
            <div className="relative h-6 w-6">
              <div className="absolute inset-0 cursor-pointer" style={{"opacity":"0"}}>
                <svg className="text-black-900 h-6 w-6" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                </svg>
              </div>
              <div className="absolute inset-0 cursor-pointer" style={{"opacity":"0"}}>
                <svg className="text-black-900 h-6 w-6" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                </svg>
              </div>
            </div>
          </button>
        </div>
      </div>
    </div>
  </header>
  )
}
