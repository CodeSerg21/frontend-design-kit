// BaselayerNavbar
// Source: https://baselayer.com/
// Category: navbars
// Auto-extracted from production site

export function BaselayerNavbar() {
  return (
  <header className="ease-[cubic-bezier(0.525, 0, 0, 1)] sticky inset-x-0 top-0 z-50 w-full border-b transition-[colors,height] duration-[225ms] bg-fadedBlue border-black/10 text-black h-16 lg:h-20">
    <div className="container h-full">
      <div className="flex h-full items-center justify-between gap-x-12">
        <div className="flex items-center gap-x-[67px]">
          <div className="relative">
            <span style={{"WebkitTouchCallout":"none"}} role="button" aria-label="Logo - tap to go home, long press for press kit menu" tabIndex="-1">
              <a className="relative block h-[1.625rem] w-auto max-w-[8.25rem] md:max-w-[9.75rem] text-blue" aria-label="Back to Home" href="/">
                {/* SVG icon - 6019 bytes */}
              </a>
            </span>
            <div className="baselayer-ease absolute top-full left-0 z-20 mt-4 w-[240px] origin-top-left rounded-sm border border-white/20 bg-white p-1 text-left shadow-[0_4px_20px_0_rgba(0,0,0,0.10)] transition-[opacity,transform] duration-[225ms] invisible scale-75 opacity-0" role="menu" aria-label="Press Kit Menu" aria-hidden="true" tabIndex="-1">
              <button className="group focus:outline-blue block w-full" type="button" role="menuitem" tabIndex="-1" aria-label="Copy logo as SVG">
                <div className="text-nav-link group-hover:bg-fadedBlue baselayer-ease flex w-full items-center gap-x-2.5 overflow-hidden rounded-xs bg-white px-2.5 py-2 transition-colors duration-300">
                </div>
              </button>
            </div>
          </div>
          <nav className="hidden xl:flex xl:items-center xl:gap-x-8">
            <div>
              <button className="text-nav-link cursor-pointer transition-opacity duration-[225ms] ease-out" type="button" aria-label="Products">
                <span>Products</span>
              </button>
              <div className="z-[2] will-change-transform xl:absolute xl:inset-x-0 xl:top-[100%] pointer-events-none xl:opacity-0" aria-hidden="true">
                <div className="pb-10 lg:overflow-hidden lg:pt-8">
                </div>
              </div>
            </div>
            <div>
              <button className="text-nav-link cursor-pointer transition-opacity duration-[225ms] ease-out" type="button" aria-label="Platform">
                <span>Platform</span>
              </button>
              <div className="z-[2] will-change-transform xl:absolute xl:inset-x-0 xl:top-[100%] pointer-events-none xl:opacity-0" aria-hidden="true">
                <div className="pb-10 lg:overflow-hidden lg:pt-8">
                </div>
              </div>
            </div>
            <div>
              <button className="text-nav-link cursor-pointer transition-opacity duration-[225ms] ease-out" type="button" aria-label="Solutions">
                <span>Solutions</span>
              </button>
              <div className="z-[2] will-change-transform xl:absolute xl:inset-x-0 xl:top-[100%] pointer-events-none xl:opacity-0" aria-hidden="true">
                <div className="pb-10 lg:overflow-hidden lg:pt-8">
                </div>
              </div>
            </div>
            <div>
              <a className="text-nav-link transition-opacity duration-[225ms] ease-out" target="_blank" href="https://docs.baselayer.com/password">
                <span>Developers</span>
              </a>
            </div>
            <div>
              <button className="text-nav-link cursor-pointer transition-opacity duration-[225ms] ease-out" type="button" aria-label="Resources">
                <span>Resources</span>
              </button>
              <div className="z-[2] will-change-transform xl:absolute xl:inset-x-0 xl:top-[100%] pointer-events-none xl:opacity-0" aria-hidden="true">
                <div className="pb-10 lg:overflow-hidden lg:pt-8">
                </div>
              </div>
            </div>
            <div>
              <a className="text-nav-link transition-opacity duration-[225ms] ease-out" target href="/partners/">
                <span>Partners</span>
              </a>
            </div>
            <div>
              <a className="text-nav-link transition-opacity duration-[225ms] ease-out" target href="/pricing/">
                <span>Pricing</span>
              </a>
            </div>
          </nav>
        </div>
        <div className="flex items-center justify-end space-x-6">
          <ul className="flex items-center space-x-[0.625rem] !lg:mr-0 max-sm:hidden">
            <li>
              <a target="_blank" href="https://console.baselayer.com/">
                <div className="btn header-btn-secondary">
                </div>
              </a>
            </li>
            <li>
              <a target href="/demo/">
                <div className="btn header-btn-primary">
                </div>
              </a>
            </li>
          </ul>
          <button className="-mr-[15px] xl:hidden" type="button">
            <div className="hamburger-react" style={{"cursor":"pointer","height":"48px","position":"relative","transition":"0.4s cubic-bezier(0, 0, 0, 1)","userSelect":"none","width":"48px","outline":"none"}} aria-label="Show menu" aria-expanded="false" role="button" tabIndex="0">
              <div style={{"transition":"0.2s cubic-bezier(0, 0, 0, 1) 0.2s","transform":"none"}}>
                <div style={{"background":"currentColor","height":"2px","left":"15px","position":"absolute","width":"18px","top":"17px","transition":"0.2s cubic-bezier(0, 0, 0, 1) 0s","transform":"none"}}>
                </div>
              </div>
              <div style={{"transition":"0.2s cubic-bezier(0, 0, 0, 1)","opacity":"1"}}>
                <div style={{"background":"currentColor","height":"2px","left":"15px","position":"absolute","width":"18px","top":"23px","transition":"0.2s cubic-bezier(0, 0, 0, 1)"}}>
                </div>
              </div>
              <div style={{"transition":"0.2s cubic-bezier(0, 0, 0, 1) 0.2s","transform":"none"}}>
                <div style={{"background":"currentColor","height":"2px","left":"15px","position":"absolute","width":"18px","top":"29px","transition":"0.2s cubic-bezier(0, 0, 0, 1) 0s","transform":"none"}}>
                </div>
              </div>
            </div>
          </button>
        </div>
      </div>
    </div>
    <div className="ease-[cubic-bezier(0.525, 0, 0, 1)] absolute inset-x-0 top-[100%] z-[1] hidden border-current/10 bg-white transition-all duration-[450ms] lg:block pointer-events-none border-b-0 opacity-100" style={{"height":"0"}}>
    </div>
  </header>
  )
}
