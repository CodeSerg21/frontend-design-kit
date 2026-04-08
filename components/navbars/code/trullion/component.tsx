// TrullionNavbar
// Source: https://trullion.com
// Category: navbars
// Auto-extracted from production site

export function TrullionNavbar() {
  return (
  <header className="header header--full-width bg-new-mid-green text-white border-opacity-[0.15] header--overlay-with-first-section ">
    <div className="my-auto w-64 lg:w-64 tablet-xl:w-48">
      <a className="text-white block w-full max-w-[144px]" href="/" aria-label="Homepage">
        {/* SVG icon - 2163 bytes */}
      </a>
    </div>
    <nav className="lg:flex hidden">
      <ul className="header-navigation flex h-full items-center [&_.nav-link]:transition-opacity [&_.nav-link]:duration-300 [&:has(li:hover)_.nav-link]:opacity-50 [&:has(li:hover)_li:hover_.nav-link]:opacity-100">
        <li className="group-parent  px-4 xl:px-5">
          <a className="nav-link text-white hover:text-sage-3x group-parent-hover:text-sage-3x after:bg-green-high " href="/blog/accounting-doesnt-need-ai-agents/" target>Auditable AI</a>
        </li>
        <li className="group-parent  px-4 xl:px-5">
          <span className="nav-link text-white hover:text-sage-3x group-parent-hover:text-sage-3x after:bg-green-high ">Platform</span>
          <div className="nav-drop-down header-dropdown-shadow   ">
            <div className="two_col_list_featured_dropdown   rounded-xlx borderx border-sage-2x bg-whitex p-3x  w-full">
              <nav className="tablet-xl:bg-new-mid-green tablet-xl:text-white bg-sage-1 px-6 pb-6 pt-6 text-black tablet-xl:px-10 tablet-xl:pb-[60px]">
                <div className="mx-auto tablet-xl:max-w-[946px]">
                </div>
              </nav>
            </div>
          </div>
        </li>
        <li className="group-parent  px-4 xl:px-5">
          <span className="nav-link text-white hover:text-sage-3x group-parent-hover:text-sage-3x after:bg-green-high ">Solutions</span>
          <div className="nav-drop-down header-dropdown-shadow   ">
            <div className="three_col_list_dropdown   rounded-xlx borderx border-sage-2x bg-whitex p-3x  w-full">
              <nav className="tablet-xl:bg-new-mid-green tablet-xl:text-white bg-sage-1 px-6 pb-6 pt-6 text-brand-black tablet-xl:px-10 tablet-xl:pb-[60px]">
                <div className="mx-auto max-w-[1440px]">
                </div>
              </nav>
            </div>
          </div>
        </li>
        <li className="group-parent  px-4 xl:px-5">
          <span className="nav-link text-white hover:text-sage-3x group-parent-hover:text-sage-3x after:bg-green-high ">Resources</span>
          <div className="nav-drop-down header-dropdown-shadow   ">
            <div className="two_col_list_featured_dropdown   rounded-xlx borderx border-sage-2x bg-whitex p-3x  w-full">
              <nav className="tablet-xl:bg-new-mid-green tablet-xl:text-white bg-sage-1 px-6 pb-6 pt-6 text-black tablet-xl:px-10 tablet-xl:pb-[60px]">
                <div className="mx-auto tablet-xl:max-w-[946px]">
                </div>
              </nav>
            </div>
          </div>
        </li>
      </ul>
    </nav>
    <div className="lg:flex my-auto hidden w-64 justify-end gap-2.5">
      <a className="t-link-small border-white border-opacity-[0.15] text-white hover:bg-white hover:bg-opacity-[0.15] block rounded-md border px-4 pt-3 pb-2.5 text-center" href="https://app.trullion.com/" target="_blank">Log in</a>
      <a className="t-link-small bg-white text-brand-black hover:bg-green-high block rounded-md px-4 pt-3 pb-2.5 text-center" href="/book-a-demo/" target>Book a demo</a>
    </div>
    <button className="mobile-nav-cta bg-sage-1 text-brand-black lg:hidden my-auto flex h-10 w-10 items-center justify-center rounded-md" type="button" aria-label="Mobile Navigation">
      <svg className="burger-icon" width="22" height="15" viewBox="0 0 22 15" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M1.52734 1.44446H21.0273" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
        </path>
        <path d="M1.52734 7.44446L21.0273 7.44446" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
        </path>
        <path d="M1.52734 13.4445L21.0273 13.4445" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
        </path>
      </svg>
      <svg className="cross-icon hidden" width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M14.6663 1.33331L1.33301 14.6666" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        </path>
        <path d="M14.6663 14.6666L1.33301 1.33331" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        </path>
      </svg>
    </button>
  </header>
  )
}
