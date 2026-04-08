// VisitorsNavbar
// Source: https://visitors.now/
// Category: navbars
// Auto-extracted from production site

export function VisitorsNavbar() {
  return (
  <header className="dark fixed top-4 left-4 right-4 z-99 md:hidden bg-background backdrop-blur-lg rounded-[24px] shadow-xs corner-superellipse/1.125 overflow-hidden" style={{"height":"auto"}}>
    <div>
      <div className="flex items-center justify-between h-13 pl-4 pr-3.25">
        <a className="active" href="/" aria-current="page">
          <svg className="shrink-0 text-fg-4" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M16 3C27 3 31 10 31 16C31 22 27 29 16 29C5 29 1 22 1 16C1 10 5 3 16 3ZM15 9C11.134 9 8 12.134 8 16C8 19.866 11.134 23 15 23H17C20.866 23 24 19.866 24 16C24 12.134 20.866 9 17 9H15Z" fill="currentColor">
            </path>
          </svg>
        </a>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-4">
            <a className="text-sm font-medium text-fg-3 hover:text-fg-4 transition-colors" href="/login">Login</a>
            <a href="/register">
              <button className="select-none flex items-center relative cursor-pointer justify-center whitespace-nowrap font-medium [&:disabled]:cursor-not-allowed transition-all [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 [&_svg]:shrink-0 [&:disabled_svg]:opacity-30 focus-visible:ring-2 focus-visible:ring-purple-2 focus-visible:ring-offset-4 focus-visible:ring-offset-background focus-visible:outline-none aria-invalid:focus-visible:ring-0 corner-superellipse/1.125 bg-purple-4 text-white enabled:hover:opacity-90 disabled:bg-purple-2 disabled:text-white dark:disabled:bg-bg-3 dark:disabled:text-white h-[32px] px-2.5 text-sm rounded-full gap-2 active:scale-99 data-[pressed]:scale-99">Register</button>
            </a>
          </div>
          <button className="flex items-center justify-center h-8 w-8 text-fg-3 hover:text-fg-4 transition-colors" type="button" aria-label="Open menu" aria-expanded="false">
            <svg width="18" height="18" fill="none" viewBox="0 0 16 16" aria-label="Menu" aria-hidden="true">
              <line style={{"transformOrigin":"50% 50%","transform":"translateY(-5px)","transformBox":"fill-box"}} x1="1" x2="15" y1="8" y2="8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
              </line>
              <line style={{"transformOrigin":"50% 50%","transform":"none","transformBox":"fill-box"}} x1="1" x2="15" y1="8" y2="8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
              </line>
              <line style={{"transformOrigin":"50% 50%","transform":"translateY(5px)","transformBox":"fill-box"}} x1="1" x2="15" y1="8" y2="8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="1">
              </line>
            </svg>
          </button>
        </div>
      </div>
    </div>
  </header>
  )
}
