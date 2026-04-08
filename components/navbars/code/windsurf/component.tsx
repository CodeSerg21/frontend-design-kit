// WindsurfNavbar
// Source: https://windsurf.com/
// Category: navbars
// Auto-extracted from production site

export function WindsurfNavbar() {
  return (
  <nav className="fixed left-0 top-0 z-[60] flex w-full items-center justify-between transition-all duration-300 bg-transparent lg:h-20">
    <div className="relative mx-auto flex flex-1 items-center px-5 py-4 lg:max-w-7xl">
      <div className="flex items-center justify-center">
        <a aria-label="Windsurf" href="/">
          <div className="flex items-center justify-between">
            <img className="w-auto transition-all duration-300 h-5" style={{"color":"transparent"}} alt="Windsurf Symbol" loading="lazy" width="1024" height="137" decoding="async" src="/logo/windsurf-white-wordmark.svg" />
          </div>
        </a>
      </div>
      <div className="hidden h-full items-center justify-center gap-4 lg:absolute lg:flex lg:-translate-x-1/2" style={{"-NavShift":"clamp(0px, calc((1150px - 100vw) / 2), 200px)","left":"calc(50% - var(--nav-shift))"}}>
        <div className="relative h-full w-fit">
          <a className="caption3 relative flex h-full items-center font-medium uppercase text-sk-white" href>
            <span className="flex items-center rounded-md px-3 py-2 transition-colors ">
              Products
              <svg className="h-4 w-4 transition-transform rotate-0" width="24" height="24" fill="none" viewBox="0 0 24 24" aria-hidden="true">
                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15.25 10.75 12 14.25l-3.25-3.5">
                </path>
              </svg>
            </span>
          </a>
        </div>
        <div className="relative h-full w-fit">
          <a className="caption3 relative flex h-full items-center font-medium uppercase text-sk-white" href>
            <span className="flex items-center rounded-md px-3 py-2 transition-colors ">
              Enterprise
              <svg className="h-4 w-4 transition-transform rotate-0" width="24" height="24" fill="none" viewBox="0 0 24 24" aria-hidden="true">
                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15.25 10.75 12 14.25l-3.25-3.5">
                </path>
              </svg>
            </span>
          </a>
        </div>
        <div className="relative h-full w-fit">
          <a className="caption3 relative flex h-full items-center font-medium uppercase text-sk-white" href="/pricing">
            <span className="flex items-center rounded-md px-3 py-2 transition-colors ">Pricing</span>
          </a>
        </div>
        <div className="relative h-full w-fit">
          <a className="caption3 relative flex h-full items-center font-medium uppercase text-sk-white" href="/blog">
            <span className="flex items-center rounded-md px-3 py-2 transition-colors ">Blog</span>
          </a>
        </div>
        <div className="relative h-full w-fit">
          <a className="caption3 relative flex h-full items-center font-medium uppercase text-sk-white" href>
            <span className="flex items-center rounded-md px-3 py-2 transition-colors ">
              Resources
              <svg className="h-4 w-4 transition-transform rotate-0" width="24" height="24" fill="none" viewBox="0 0 24 24" aria-hidden="true">
                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15.25 10.75 12 14.25l-3.25-3.5">
                </path>
              </svg>
            </span>
          </a>
        </div>
        <div className="relative h-full w-fit">
          <a className="caption3 relative flex h-full items-center font-medium uppercase text-sk-white" href>
            <span className="flex items-center rounded-md px-3 py-2 transition-colors ">
              Company
              <svg className="h-4 w-4 transition-transform rotate-0" width="24" height="24" fill="none" viewBox="0 0 24 24" aria-hidden="true">
                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15.25 10.75 12 14.25l-3.25-3.5">
                </path>
              </svg>
            </span>
          </a>
        </div>
      </div>
    </div>
    <div className="absolute inset-y-0 right-0 flex items-center gap-2">
      <div className="hidden h-full items-center gap-3 lg:flex">
        <template id="B:1">
        </template>
        <a className="flex h-full" href="/download">
          <button className="cursor-pointer whitespace-nowrap font-medium leading-6 transition-colors inline-flex items-center justify-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-4 disabled:pointer-events-none [&_svg]:pointer-events-none [&_svg]:size-6 [&_svg]:shrink-0 rounded-[2px] caption3 h-full rounded-none px-10 text-sm font-medium uppercase text-sk-aqua-shade bg-sk-aqua hover:bg-sk-aqua-tint">Download</button>
        </a>
      </div>
      <button className="flex items-center justify-center bg-sk-aqua px-5 py-4 text-sk-black focus:outline-none lg:hidden" aria-label="Open mobile menu">
        <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path fillRule="evenodd" d="M3 6.75A.75.75 0 0 1 3.75 6h16.5a.75.75 0 0 1 0 1.5H3.75A.75.75 0 0 1 3 6.75ZM3 12a.75.75 0 0 1 .75-.75h16.5a.75.75 0 0 1 0 1.5H3.75A.75.75 0 0 1 3 12Zm0 5.25a.75.75 0 0 1 .75-.75h16.5a.75.75 0 0 1 0 1.5H3.75a.75.75 0 0 1-.75-.75Z" clipRule="evenodd">
          </path>
        </svg>
      </button>
    </div>
  </nav>
  )
}
