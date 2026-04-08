// DaylightNavbar
// Source: https://daylightcomputer.com/
// Category: navbars
// Auto-extracted from production site

export function DaylightNavbar() {
  return (
  <header className="header_header__w2BOs max-lg:hero-inner-tight lg:p-vw-4">
    <a className="inline-flex items-center whitespace-nowrap pointer-events-auto" style={{"-Height":"1px"}} id="header-logo-link" aria-label="Home" href="/">
      <svg className="header_logo__9b1Md header_header-menu-color-transition__1qECW" width="22" height="22" viewBox="0 0 22 22" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <path d="M15.2329 0.561035V15.2278H0.564453C2.27626 19.2019 6.23112 21.9956 10.8353 21.9956C17.0037 21.9956 22.0014 16.9984 22.0014 10.8307C22.0014 6.22707 19.2172 2.27265 15.2329 0.561035Z" fill="currentColor">
        </path>
        <path d="M7.61248 0.0200195V7.61408H0.0175781C0.234013 11.3914 3.36249 14.3819 7.18946 14.3819C11.0164 14.3819 14.381 11.1652 14.381 7.1911C14.381 3.217 11.3903 0.236431 7.61248 0.0200195Z" fill="currentColor">
        </path>
        <path d="M3.38426 6.76777C5.25333 6.76777 6.76852 5.25275 6.76852 3.38388C6.76852 1.51502 5.25333 0 3.38426 0C1.51518 0 0 1.51502 0 3.38388C0 5.25275 1.51518 6.76777 3.38426 6.76777Z" fill="currentColor">
        </path>
      </svg>
    </a>
    <div className="flex items-center">
      <div className="header_menu-icon__qpdmJ lg:bg-transparent overflow-hidden pointer-events-auto border bg-moonlight/80 border-black/10">
        <a className="inline-flex items-center whitespace-nowrap lg:hidden h-auto will-change-[width] transition-[width] pointer-events-none w-0" style={{"-Height":"1px"}} aria-disabled="true" href="/cart">
          <div className="absolute right-[calc(var(--header-height)+4px)] h-[calc(100%-8px)] w-[calc(var(--header-height)*2+20px)] overflow-hidden rounded-md">
            <span className="absolute inset-0 transition-colors duration-700 bg-night/20">
            </span>
            <button className="button_button__HOmVR rounded-[1em] font-sans text-base lg:text-scale-xs/base paragraph-uppercase font-medium whitespace-nowrap button_unstyled___LX37 gap-1 relative z-10 w-full h-full flex items-center justify-center !text-sm text-night">
              <span>Order now</span>
            </button>
          </div>
        </a>
        <button className="relative right-0 block shrink-0 size-7" aria-label="Toggle menu">
          <svg className="w-6 absolute-centered" viewBox="0 0 24 24" id="menu-open-icon" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect className="menu-open-rect" y="17" width="16" height="4" fill="currentColor">
            </rect>
            <rect className="menu-open-rect" y="10" width="24" height="4" fill="currentColor">
            </rect>
            <rect className="menu-open-rect" y="3" width="20" height="4" fill="currentColor">
            </rect>
          </svg>
          <svg className="w-6 absolute-centered" id="menu-close-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect className="opacity-0 menu-close-rect" x="5.41602" y="2.58838" width="22.6119" height="4" transform="rotate(45 5.41602 2.58838)" fill="currentColor">
            </rect>
            <rect className="opacity-0 menu-close-rect" x="2.58594" y="18.5791" width="22.6143" height="4" transform="rotate(-45 2.58594 18.5791)" fill="currentColor">
            </rect>
          </svg>
        </button>
      </div>
      <div className="relative">
        <nav className="group paragraph pointer-events-auto rounded-em-[14/16] overflow-hidden max-lg:hidden border border-black/10" style={{"-SubmenuAnimationDuration":"400ms","-AddonAnimationDuration":"400ms"}} aria-label="Main" dir="ltr">
          <div style={{"position":"relative"}}>
            <ul className="flex relative z-10 items-center h-em-[58/16] p-em-[6/16] backdrop-blur-lg header_header-menu-color-transition__1qECW bg-moonlight/80" dir="ltr">
              <li>
                <a className="inline-flex items-center whitespace-nowrap pointer-events-auto first:pl-em-[16/16] p-em-[12/16]" style={{"-Height":"1px"}} id="nav-home-link" href="/">Home</a>
              </li>
              <li>
                <a className="inline-flex items-center whitespace-nowrap pointer-events-auto first:pl-em-[16/16] p-em-[12/16] opacity-70 hover:opacity-100 transition-opacity ease-in" style={{"-Height":"1px"}} id="nav-product-link" href="/product">Product</a>
              </li>
              <li>
                <a className="inline-flex items-center whitespace-nowrap pointer-events-auto first:pl-em-[16/16] p-em-[12/16] opacity-70 hover:opacity-100 transition-opacity ease-in" style={{"-Height":"1px"}} id="nav-faq-link" href="/faq">FAQ</a>
              </li>
              <button className="button_button__HOmVR rounded-[1em] font-sans text-base lg:text-scale-xs/base paragraph-uppercase font-medium whitespace-nowrap bg-amber text-night h-em-[54/16] min-w-[12.75em] button_primary__q4mcz flex items-center justify-center gap-1 rounded-em-[8/14] h-em-[34/14] min-w-em-[132/14] !text-em-[14/16] ml-em-[12/16]" id="header-cart-button">
                <span>Order now</span>
              </button>
            </ul>
          </div>
        </nav>
      </div>
    </div>
  </header>
  )
}
