// CraftworkNavbar
// Source: https://craftwork.design/
// Category: navbars
// Auto-extracted from production site

export function CraftworkNavbar() {
  return (
  <header className="bg-background-surface-1 sticky top-0 z-[100] flex items-center justify-between gap-4 px-[17px] h-[60px]">
    <div className="flex md:hidden items-center gap-[15px] w-full">
      <span className="flex items-center" style={{"WebkitTouchCallout":"none"}}>
        <button className="m-0 p-0 w-[34px] h-[34px] cursor-pointer" type="button" aria-label="Go to homepage">
          <svg className="select-none pointer-events-none" fill="none" height="34" viewBox="0 0 34 34" width="34" xmlns="http://www.w3.org/2000/svg">
            <path className="fill-logo" clipRule="evenodd" d="M34 17C34 26.3888 26.3888 34 17 34C7.61116 34 0 26.3888 0 17C0 7.61116 7.61116 0 17 0C26.3888 0 34 7.61116 34 17ZM17.0805 19.4162C20.2138 14.9852 20.3521 12.2998 17.0805 7.55556C13.7465 12.401 14.1762 14.9694 17.0805 19.4162ZM15.5914 25.1878C16.0895 19.7838 14.8665 17.389 9.66113 14.9162C9.19652 20.7795 10.8529 22.7889 15.5914 25.1878ZM18.5883 25.1878C18.0903 19.7839 19.3132 17.3891 24.5186 14.9162C24.9832 20.7795 23.3269 22.7889 18.5883 25.1878Z" fill="black" fillRule="evenodd" id="Craftwork Logo">
            </path>
          </svg>
        </button>
      </span>
      <button className="w-[350px] h-[38px] bg-background-surface-3 rounded-full flex items-center gap-2 pl-3 pr-2 md:hover:bg-background-surface-4 transition-colors border border-stroke-primary" type="button" aria-label="Search">
        <svg className="text-text-icons-tertiary flex-shrink-0" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M10 10m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0">
          </path>
          <path d="M21 21l-6 -6">
          </path>
        </svg>
        <span className="flex-1 text-left text-text-icons-tertiary body-s-regular">Search</span>
        <div className="bg-background-surface-4 rounded-md px-1.5 py-0.5 flex items-center gap-0.5 flex-shrink-0">
          <svg className="text-text-icons-secondary" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
            <path d="M7 9a2 2 0 1 1 2 -2v10a2 2 0 1 1 -2 -2h10a2 2 0 1 1 -2 2v-10a2 2 0 1 1 2 2h-10">
            </path>
          </svg>
          <span className="text-xs font-medium text-text-icons-secondary">K</span>
        </div>
      </button>
      <button className="flex items-center justify-center size-[38px] flex-shrink-0" type="button" aria-label="Open menu">
        <svg className="text-text-icons-primary" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 6l16 0">
          </path>
          <path d="M4 12l16 0">
          </path>
          <path d="M4 18l16 0">
          </path>
        </svg>
      </button>
    </div>
    <div className="hidden md:contents">
      <nav className="z-50" aria-label="Main" dir="ltr">
        <div style={{"position":"relative"}}>
          <ul className="relative h-full flex items-center z-0 list-none gap-[15px] lg:gap-[25px]" dir="ltr">
            <li className="relative z-0">
              <span className="flex items-center" style={{"WebkitTouchCallout":"none"}}>
                <button className="m-0 p-0 w-[34px] h-[34px] cursor-pointer" type="button" aria-label="Go to homepage">
                </button>
              </span>
            </li>
            <li className="relative hidden md:block">
              <a className="body-s-regular text-text-icons-secondary no-underline transition flex items-center h-[60px] px-[8px] -mx-[8px] lg:px-[15px] lg:-mx-[15px] md:hover:text-text-icons-primary data-[state=open]:text-text-icons-primary" id="nav-trigger-packs" aria-expanded="false" aria-controls="nav-content-packs" href="/catalog">Packs</a>
            </li>
            <li className="relative hidden md:block">
              <a className="body-s-regular text-text-icons-secondary no-underline transition flex items-center h-[60px] px-[8px] -mx-[8px] lg:px-[15px] lg:-mx-[15px] md:hover:text-text-icons-primary data-[state=open]:text-text-icons-primary" id="nav-trigger-assets" aria-expanded="false" aria-controls="nav-content-assets" href="/assets">Assets</a>
            </li>
            <li className="relative hidden md:block">
              <a className="body-s-regular text-text-icons-secondary no-underline transition flex items-center h-[60px] px-[8px] -mx-[8px] lg:px-[15px] lg:-mx-[15px] md:hover:text-text-icons-primary data-[state=open]:text-text-icons-primary" id="nav-trigger-websites" aria-expanded="false" aria-controls="nav-content-websites" href="/curated/websites">Websites</a>
            </li>
            <li className="relative hidden md:block">
              <a className="body-s-regular text-text-icons-secondary no-underline transition flex items-center h-[60px] px-[8px] -mx-[8px] lg:px-[15px] lg:-mx-[15px] md:hover:text-text-icons-primary data-[state=open]:text-text-icons-primary" id="nav-trigger-sections" aria-expanded="false" aria-controls="nav-content-sections" href="/curated/sections">Sections</a>
            </li>
            <div className="hidden md:block lg:hidden">
              <button className="w-[350px] h-[38px] bg-background-surface-3 rounded-full flex items-center gap-2 pl-3 pr-2 md:hover:bg-background-surface-4 transition-colors border border-stroke-primary" type="button" aria-label="Search">
                <svg className="text-text-icons-tertiary flex-shrink-0" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                </svg>
                <span className="flex-1 text-left text-text-icons-tertiary body-s-regular">Search</span>
                <div className="bg-background-surface-4 rounded-md px-1.5 py-0.5 flex items-center gap-0.5 flex-shrink-0">
                </div>
              </button>
            </div>
          </ul>
        </div>
        <div className="absolute top-[55px] left-[32px]">
          <div className="absolute -top-[5px] left-0 right-0 h-[10px]">
          </div>
        </div>
      </nav>
      <div className="hidden lg:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
        <div className="pointer-events-auto">
          <button className="w-[350px] h-[38px] bg-background-surface-3 rounded-full flex items-center gap-2 pl-3 pr-2 md:hover:bg-background-surface-4 transition-colors border border-stroke-primary" type="button" aria-label="Search">
            <svg className="text-text-icons-tertiary flex-shrink-0" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M10 10m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0">
              </path>
              <path d="M21 21l-6 -6">
              </path>
            </svg>
            <span className="flex-1 text-left text-text-icons-tertiary body-s-regular">Search</span>
            <div className="bg-background-surface-4 rounded-md px-1.5 py-0.5 flex items-center gap-0.5 flex-shrink-0">
              <svg className="text-text-icons-secondary" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 9a2 2 0 1 1 2 -2v10a2 2 0 1 1 -2 -2h10a2 2 0 1 1 -2 2v-10a2 2 0 1 1 2 2h-10">
                </path>
              </svg>
              <span className="text-xs font-medium text-text-icons-secondary">K</span>
            </div>
          </button>
        </div>
      </div>
      <nav className="flex gap-[15px] lg:gap-[25px] items-center justify-end" aria-label="Main" dir="ltr">
        <div style={{"position":"relative"}}>
          <ul className="flex gap-[15px] lg:gap-[25px] items-center list-none" dir="ltr">
            <a className="hidden xl:block body-s-regular text-text-icons-secondary md:hover:text-text-icons-primary transition whitespace-nowrap" href="/become-an-author">Become an author</a>
            <a className="flex flex-row  justify-center items-center gap-1.5 transition-all duration-300 h-[30px] px-2 body-s-regular [&>svg]:!h-5 [&>svg]:!w-5 rounded-lg bg-background-brand md:hover:bg-background-brand-hover md:active:bg-background-brand-pressed text-text-icons-primary-invariably shadow-card border border-solid border-stroke-primary hidden md:flex text-nowrap" aria-label="label" aria-describedby="describedby" href="/pro">
              <svg className="tabler-icon tabler-icon-bolt" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M13 3l0 7l6 0l-8 11l0 -7l-6 0l8 -11">
                </path>
              </svg>
              Pro Access
            </a>
            <button className="flex items-center gap-[6px] text-text-icons-secondary md:hover:text-text-icons-primary transition-colors duration-200 min-w-10 justify-center" type="button" aria-label="Shopping cart">
              <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 19m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0">
                </path>
                <path d="M17 19m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0">
                </path>
                <path d="M17 17h-11v-14h-2">
                </path>
                <path d="M6 5l14 1l-1 7h-13">
                </path>
              </svg>
            </button>
            <template>
            </template>
            <div className="flex gap-[25px] items-center">
              <button className="body-s-regular text-text-icons-secondary md:hover:text-text-icons-primary transition-colors duration-200 no-underline" type="button">Login</button>
              <template>
              </template>
            </div>
            <li className="relative z-0 hidden md:block">
              <button className="md:hover:text-text-icons-primary duration-200 text-text-icons-secondary transition flex items-center justify-center h-[60px]" id="nav-trigger-more-options" aria-expanded="false" aria-controls="nav-content-more-options" aria-label="More options">
                <svg className="tabler-icon tabler-icon-menu-2" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                </svg>
              </button>
            </li>
          </ul>
        </div>
        <template>
        </template>
        <template>
        </template>
      </nav>
    </div>
  </header>
  )
}
