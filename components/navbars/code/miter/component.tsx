// MiterNavbar
// Source: https://www.miter.com/
// Category: navbars
// Auto-extracted from production site

export function MiterNavbar() {
  return (
  <header className="sticky inset-x-0 top-0 z-50 h-16 w-full transform-gpu px-5 transition-[translate] duration-300 md:px-10 lg:h-18.5 bg-white">
    <div className="mx-auto h-full w-full max-w-[1360px]">
      <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between">
        <div className="flex max-w-[200px] flex-1">
          <div className="h-5.5 w-24.75 cursor-pointer md:h-6.5 md:w-28">
            <a className="inline-block scale-100 transition-[scale] duration-300 active:scale-95" aria-label="Back to Home" href="/">
              {/* SVG icon - 6316 bytes */}
            </a>
          </div>
        </div>
        <div className="hidden flex-auto flex-col justify-center lg:flex">
          <nav className="group mx-auto flex gap-10 text-[0.938rem]">
            <div className="relative z-50">
              <div className="cursor-pointer transition-opacity duration-200 group-hover:[&:not(:hover)]:opacity-50" aria-label="Menu" role="button" tabIndex="0" aria-expanded="false" aria-haspopup="true">
                <span>Platform</span>
              </div>
            </div>
            <div className="relative z-50">
              <div className="cursor-pointer transition-opacity duration-200 group-hover:[&:not(:hover)]:opacity-50" aria-label="Menu" role="button" tabIndex="0" aria-expanded="false" aria-haspopup="true">
                <span>Solutions</span>
              </div>
            </div>
            <div className="relative z-50">
              <a className="transition-opacity duration-200 group-hover:[&:not(:hover)]:opacity-50" tabIndex="0" target href="/customer-stories/">
                <span>Customers</span>
              </a>
            </div>
            <div className="relative z-50">
              <div className="cursor-pointer transition-opacity duration-200 group-hover:[&:not(:hover)]:opacity-50" aria-label="Menu" role="button" tabIndex="0" aria-expanded="false" aria-haspopup="true">
                <span>Resources</span>
              </div>
            </div>
            <div className="relative z-50">
              <div className="cursor-pointer transition-opacity duration-200 group-hover:[&:not(:hover)]:opacity-50" aria-label="Menu" role="button" tabIndex="0" aria-expanded="false" aria-haspopup="true">
                <span>Company</span>
              </div>
            </div>
          </nav>
        </div>
        <div>
          <div>
            <div className="-mr-[15px] lg:hidden" role="button" tabIndex="0">
              <div className="hamburger-react" style={{"cursor":"pointer","height":"48px","position":"relative","transition":"0.4s cubic-bezier(0, 0, 0, 1)","userSelect":"none","width":"48px","outline":"none"}} aria-label="Show menu" aria-expanded="false" role="button" tabIndex="0">
                <div style={{"transition":"0.2s cubic-bezier(0, 0, 0, 1) 0.2s","transform":"none"}}>
                </div>
                <div style={{"transition":"0.2s cubic-bezier(0, 0, 0, 1)","opacity":"1"}}>
                </div>
                <div style={{"transition":"0.2s cubic-bezier(0, 0, 0, 1) 0.2s","transform":"none"}}>
                </div>
              </div>
            </div>
          </div>
          <div className="hidden items-center gap-3 lg:flex">
            <a className="flex items-center" aria-label="Login" target href="https://team.miter.com/login">
              <div className="group relative inline-block overflow-hidden rounded-xs transition-[scale] duration-30 group-active:scale-[0.975] active:scale-[0.975]">
                <div className="font-body font-medium relative  ease-in-out transition-[color,background-color,border-color,scale] whitespace-nowrap  text-center items-center  group duration-500 justify-center select-none appearance-none inline-flex gap-3 rounded-xs text-[1rem] px-4.5 leading-[1.1] bg-midnight/5 text-midnight hover:bg-midnight/10 py-3 text-[15px]">
                </div>
                <div className="pointer-events-none absolute inset-0 flex justify-center overflow-hidden opacity-0 transition-[opacity] duration-800 ease-in-out group-hover:opacity-100">
                </div>
              </div>
            </a>
            <a className="flex items-center" aria-label="Get a demo" target href="/request-demo/">
              <div className="group relative inline-block overflow-hidden rounded-xs transition-[scale] duration-30 group-active:scale-[0.975] active:scale-[0.975]">
                <div className="font-body font-medium relative  ease-in-out transition-[color,background-color,border-color,scale] whitespace-nowrap  text-center items-center  group duration-500 justify-center select-none appearance-none inline-flex gap-3 rounded-xs text-[1rem] px-4.5 leading-[1.1] bg-midnight text-white hover:bg-purple py-3 text-[15px]">
                </div>
                <div className="pointer-events-none absolute inset-0 flex justify-center overflow-hidden opacity-0 transition-[opacity] duration-800 ease-in-out group-hover:opacity-100">
                </div>
              </div>
            </a>
          </div>
        </div>
      </div>
    </div>
  </header>
  )
}
