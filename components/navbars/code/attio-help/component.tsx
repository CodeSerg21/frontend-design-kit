// AttioHelpNavbar
// Source: https://attio.com/help/reference/managing-your-data/records/merge-and-delete-records
// Category: navbars
// Auto-extracted from production site

export function AttioHelpNavbar() {
  return (
  <header className="border-subtle-stroke border-b bg-primary-background/95 transition-colors duration-250 dark:bg-primary-background">
    <div className="absolute inset-0 -z-1 backdrop-blur-md">
    </div>
    <div className="site-banner dark isolate flex h-(--site-header-banner-visible-height) w-full items-center justify-center bg-(--color-banner-background)" style={{"boxShadow":"0px 1px 2px 0px oklch(0 0 0 / 0.01),0px 2px 4px -1px oklch(0 0 0 / 0.02),0px 4px 8px -2px oklch(0 0 0 / 0.03)"}}>
      <div className="container flex h-full items-center justify-center">
        <div className="relative flex size-full items-stretch justify-center px-12 max-md:justify-start max-md:pl-0">
          <a className="group relative flex size-full items-center justify-center gap-1.5 text-primary-foreground max-md:justify-start" href="/platform/ask">
            <span className="attio-group-hover-underline relative truncate text-[13px]/5">Ask more from CRM. Ask Attio.</span>
            <svg className="transition-[translate] duration-400 ease-in-out group-hover:translate-x-0.25 group-hover:duration-150 group-active:translate-x-0.25 group-active:duration-50 motion-reduce:transition-none motion-reduce:group-active:translate-x-0 motion-reduce:group-hover:translate-x-0" width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.1" d="M2.25 7h9.5m0 0L8.357 3.5M11.75 7l-3.393 3.5">
              </path>
            </svg>
          </a>
          <button className="inline-flex cursor-pointer items-center justify-center text-nowrap border text-base transition-colors duration-300 ease-in-out hover:duration-50 active:duration-50 disabled:pointer-events-none disabled:cursor-default size-8 rounded-[10px] button-outline !bg-transparent !border-transparent dark absolute top-1/2 right-0 -translate-y-1/2 hover:!border-tertiary-foreground" aria-label="Dismiss banner">
            <svg className="dark:text-white-500 text-tertiary-foreground" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 18" width="18" height="18" fill="none">
              <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.1" d="m12.5 5.5-7 7m7 0-7-7">
              </path>
            </svg>
          </button>
        </div>
      </div>
    </div>
    <div className="container">
      <nav className="pt-2 pb-[7px] lg:pt-4 lg:pb-[15px]">
        <div className="flex items-center justify-between">
          <div className="flex grow items-center gap-x-9">
            <a className="-mx-1.5 rounded-xl px-1.5" style={{"WebkitTouchCallout":"none"}} aria-label="Attio homepage" referrerpolicy="same-origin" href="/">
              {/* SVG icon - 4341 bytes */}
            </a>
            <nav className="relative z-1">
              <ul className="hidden items-center gap-x-1.5 lg:flex" aria-orientation="horizontal">
                <li>
                </li>
                <li>
                </li>
              </ul>
            </nav>
          </div>
        </div>
      </nav>
    </div>
  </header>
  )
}
