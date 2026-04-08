// SupabaseDocumentationNavbar
// Source: https://supabase.com/docs
// Category: navbars
// Auto-extracted from production site

export function SupabaseDocumentationNavbar() {
  return (
  <nav className="w-full z-40 flex flex-col border-b backdrop-blur backdrop-filter bg bg-opacity-75" aria-label="top bar">
    <div className="w-full px-5 lg:pl-10 flex justify-between h-[var(--header-height)] gap-3">
      <div className="hidden lg:flex h-full items-center justify-center gap-2">
        <a className="relative justify-center cursor-pointer space-x-2 text-center font-regular ease-out duration-200 rounded-md outline-none transition-all outline-0 focus-visible:outline-4 focus-visible:outline-offset-1 border text-foreground bg-alternative dark:bg-muted hover:bg-selection border-strong hover:border-stronger focus-visible:outline-brand-600 data-[state=open]:bg-selection data-[state=open]:outline-brand-600 data-[state=open]:border-button-hover flex shrink-0 items-center w-fit !bg-transparent !border-none !shadow-none" href="/docs">
          <img className="hidden dark:block !m-0" style={{"color":"transparent"}} alt="Supabase wordmark" loading="eager" width="96" height="18" decoding="async" src="/docs/supabase-dark.svg" />
          <img className="block dark:hidden !m-0" style={{"color":"transparent"}} alt="Supabase wordmark" loading="eager" width="96" height="18" decoding="async" src="/docs/supabase-light.svg" />
          <span className="font-mono text-sm font-medium text-brand-link mb-px">DOCS</span>
        </a>
        <div className="flex relative gap-2 justify-start items-end w-full h-full">
          <nav className="relative z-10 flex-1 items-center w-full flex justify-start h-full" aria-label="Main" dir="ltr">
            <div style={{"position":"relative"}}>
              <ul className="group flex flex-1 list-none items-center justify-center px-6 space-x-2 h-[var(--header-height)]" dir="ltr">
                <li className="text-sm relative h-full">
                </li>
                <li className="text-sm relative h-full">
                </li>
                <li className="text-sm relative h-full">
                </li>
                <li className="text-sm relative h-full">
                </li>
                <li className="text-sm relative h-full">
                </li>
                <li className="text-sm relative h-full">
                </li>
              </ul>
            </div>
          </nav>
        </div>
      </div>
    </div>
  </nav>
  )
}
