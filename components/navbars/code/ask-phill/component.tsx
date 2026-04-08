// AskPhillNavbar
// Source: https://askphill.com/
// Category: navbars
// Auto-extracted from production site

export function AskPhillNavbar() {
  return (
  <header-menu className="pointer-events-none fixed bottom-4 left-[50%] isolate z-20 flex -translate-x-[50%] items-end justify-center text-[--accent] opacity-100 transition-all duration-300 ease-in-out [--active-circle-x-add:40px] [--button-height:40px] [--button-width:121px] [--circle-size:32px] [--menu-width:161px] data-[footer-menu-visible]:translate-y-[200%] group-data-[intro-loading]/body:pr-[--scrollbar-width] group-data-[intro-playing]/body:pr-[--scrollbar-width] group-data-[intro-hide-menu]/body:opacity-0 lg:bottom-auto lg:left-[1.5rem] lg:top-[1.5rem] lg:translate-x-0 lg:data-[footer-menu-visible]:translate-y-0" style={{"-Accent":"var(--tw-color-white)","-Color":"var(--tw-color-red)"}} id="header-menu-button">
    <button className="pointer-events-auto z-10 flex h-[--button-height] w-[--button-width] items-center rounded-full bg-[--color] p-[4px] transition-colors duration-300" type="button">
      <span className="absolute inset-0 block rounded-[inherit] shadow-[0px_0px_0px_0px_rgba(0,_0,_0,_0.10),_4px_2px_9px_0px_rgba(0,_0,_0,_0.10),_14px_10px_17px_0px_rgba(0,_0,_0,_0.09)]">
      </span>
      <div className="relative grid aspect-square size-[--circle-size] shrink-0 grid-cols-[auto,auto,auto] rounded-full bg-[--accent] transition-colors duration-300" aria-hidden>
        <svg className="absolute size-[18px] place-self-center text-[--color] transition-colors duration-300" aspectratio="xMidYMid meet" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 8H24M0 17H24" stroke="currentColor" strokeWidth="3.5">
          </path>
        </svg>
      </div>
      <div className="w-full pr-[6px] text-[1.25rem] font-bold tracking-[-0.01em]">
        <span className="block">Menu</span>
      </div>
    </button>
    <nav className="pointer-events-none absolute bottom-0 h-[--button-height] w-[--menu-width] overflow-hidden rounded-[24px] bg-[--color] text-[20px] font-bold leading-none tracking-[-0.04em] text-[--accent] opacity-0 shadow-[0px_0px_0px_0px_rgba(0,_0,_0,_0.10),_4px_2px_9px_0px_rgba(0,_0,_0,_0.10),_14px_10px_17px_0px_rgba(0,_0,_0,_0.09)] lg:bottom-auto lg:top-0">
      <div className="flex flex-col-reverse items-center py-[10px] text-center lg:flex-col">
        <a className="group/link z-10 flex w-full items-center justify-center py-[13px] transition-colors duration-200 data-[active]:text-[--color]" href="/">Home</a>
        <a className="group/link z-10 flex w-full items-center justify-center py-[13px] transition-colors duration-200 data-[active]:text-[--color]" href="/blogs/cases">Our work</a>
        <a className="group/link z-10 flex w-full items-center justify-center py-[13px] transition-colors duration-200 data-[active]:text-[--color]" href="/pages/services">Services</a>
        <a className="group/link z-10 flex w-full items-center justify-center py-[13px] transition-colors duration-200 data-[active]:text-[--color]" href="/pages/about">About us</a>
        <a className="group/link z-10 flex w-full items-center justify-center py-[13px] transition-colors duration-200 data-[active]:text-[--color]" href="/blogs/blog">Insights</a>
        <a className="group/link z-10 flex w-full items-center justify-center py-[13px] transition-colors duration-200 data-[active]:text-[--color]" href="/pages/contact">Get in touch</a>
        <span className="absolute bottom-[10px] block w-[calc(100%-20px)] rounded-full bg-[--accent] py-[13px] lg:bottom-auto lg:top-[10px]" aria-hidden>
        </span>
      </div>
    </nav>
  </header-menu>
  )
}
