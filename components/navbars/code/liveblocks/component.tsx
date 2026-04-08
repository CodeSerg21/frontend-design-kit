// LiveblocksNavbar
// Source: https://liveblocks.io/
// Category: navbars
// Auto-extracted from production site

export function LiveblocksNavbar() {
  return (
  <header className="fixed top-0 right-0 left-0 z-(--z-index-higher) before:absolute before:inset-0 before:border-b before:border-marketing-divider-bold before:bg-marketing-surface-base before:transition-opacity before:duration-500 before:ease-out after:absolute after:inset-0 after:z-30 after:bg-marketing-surface-base before:opacity-0 after:hidden">
    <div className="container mx-auto max-w-(--breakpoint-xl) px-outer-gutter">
      <div className="relative z-40 flex h-(--marketing-header-height) items-center justify-between py-3 lg:py-4">
        <div className="relative flex items-center justify-between lg:justify-start">
          <a className="group z-10 mr-1 -ml-3 rounded-md px-3 py-0.5" aria-label="Liveblocks" href="/">
            <span style={{"WebkitTouchCallout":"none"}}>
              {/* SVG icon - 6583 bytes */}
            </span>
          </a>
          <div className="fixed top-0 right-0 left-0 z-0 flex-col justify-start border-b border-marketing-divider bg-marketing-surface-base will-change-transform lg:relative lg:inset-auto lg:z-auto lg:flex! lg:transform-none! lg:flex-row lg:items-center lg:border-none lg:bg-transparent hidden">
            <ul className="flex flex-col justify-start pt-16 lg:flex-row lg:items-center lg:pt-0">
              <li>
                <button className="lg:text-auto group relative block w-full rounded-md px-outer-gutter py-3 text-left text-sm font-medium lg:px-3 lg:py-2 lg:hidden">Product</button>
                <button className="lg:text-auto group relative w-full rounded-md px-outer-gutter py-3 text-left text-sm font-medium lg:px-3 lg:py-2 hidden lg:block navigation-item">
                  Product
                </button>
              </li>
              <li>
                <button className="lg:text-auto group relative block w-full rounded-md px-outer-gutter py-3 text-left text-sm font-medium lg:px-3 lg:py-2 lg:hidden">Resources</button>
                <button className="lg:text-auto group relative w-full rounded-md px-outer-gutter py-3 text-left text-sm font-medium lg:px-3 lg:py-2 hidden lg:block navigation-item">
                  Resources
                </button>
              </li>
              <li>
                <a className="lg:text-auto group relative block w-full rounded-md px-outer-gutter py-3 text-left text-sm font-medium lg:px-3 lg:py-2 lg:hidden" href="/docs">Docs</a>
                <a className="lg:text-auto group relative w-full rounded-md px-outer-gutter py-3 text-left text-sm font-medium lg:px-3 lg:py-2 hidden lg:block navigation-item" href="/docs">Docs</a>
              </li>
              <li>
                <a className="lg:text-auto group relative block w-full rounded-md px-outer-gutter py-3 text-left text-sm font-medium lg:px-3 lg:py-2 lg:hidden" href="/pricing">Pricing</a>
                <a className="lg:text-auto group relative w-full rounded-md px-outer-gutter py-3 text-left text-sm font-medium lg:px-3 lg:py-2 hidden lg:block navigation-item" href="/pricing">Pricing</a>
              </li>
            </ul>
            <nav className="flex w-full items-center justify-evenly gap-6 px-outer-gutter py-6 lg:hidden" aria-label="account">
              <a className="grow group relative inline-flex appearance-none items-center justify-center overflow-hidden font-medium outline-hidden transition duration-300 ease-out will-change-transform select-none h-9 text-sm rounded-md px-3.5 active:bg-marketing-surface-faded-bolder" href="/auth/login">
                <div className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-150 ease-out group-hover:opacity-100 rounded-md" style={{"-PointerX":"0px","-PointerY":"0px","top":"-100px","left":"-100px","width":"200px","height":"200px","transform":"translateX(var(--pointer-x)) translateY(var(--pointer-y))","backgroundImage":"radial-gradient(100px circle, hsla(256, 7%, 97%, 0.12), hsla(256, 7%, 97%, 0))"}}>
                </div>
                <span className="relative z-10 flex items-center">Sign in</span>
              </a>
              <a className="grow group relative inline-flex appearance-none items-center justify-center overflow-hidden font-medium outline-hidden transition duration-300 ease-out will-change-transform select-none h-9 text-sm rounded-md px-3.5 bg-marketing-surface-base-inverse text-marketing-inverse hover:bg-marketing-surface-base-inverse-subtle active:bg-marketing-surface-base-inverse" href="/auth/signup">
                <div className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-150 ease-out group-hover:opacity-100 rounded-md" style={{"-PointerX":"0px","-PointerY":"0px","top":"-100px","left":"-100px","width":"200px","height":"200px","transform":"translateX(var(--pointer-x)) translateY(var(--pointer-y))","backgroundImage":"radial-gradient(100px circle, hsla(256, 7%, 97%, 1), hsla(256, 7%, 97%, 0))"}}>
                </div>
                <span className="relative z-10 flex items-center">Get started</span>
              </a>
            </nav>
          </div>
        </div>
        <button className="group relative inline-flex appearance-none items-center justify-center overflow-hidden font-medium outline-hidden transition duration-300 ease-out will-change-transform select-none h-9 text-sm w-9 rounded-md p-0 bg-marketing-surface-faded focus:bg-marketing-surface-faded-bold active:bg-marketing-surface-faded-bolder z-10 lg:hidden" type="button">
          <div className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-150 ease-out group-hover:opacity-100 rounded-md" style={{"-PointerX":"0px","-PointerY":"0px","top":"-100px","left":"-100px","width":"200px","height":"200px","transform":"translateX(var(--pointer-x)) translateY(var(--pointer-y))","backgroundImage":"radial-gradient(100px circle, hsla(256, 7%, 97%, 0.08), hsla(256, 7%, 97%, 0))"}}>
          </div>
          <span className="relative z-10 flex items-center">
            <svg className="h-6 w-6" aria-hidden="true" focusable="false" width="16" height="16" viewBox="0 0 16 16" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
              <path d="M2 3h12v1H2V3Zm0 9h12v1H2v-1Zm0-6h12v1H2V6Zm0 3h12v1H2V9Z">
              </path>
            </svg>
            <span className="sr-only">Open menu</span>
          </span>
        </button>
        <div className="hidden h-[36px] items-center gap-1 lg:flex" style={{"transformOrigin":"50% top 0"}}>
          <div className="flex items-center gap-1" style={{"opacity":"1"}}>
            <a className="group relative inline-flex appearance-none items-center justify-center overflow-hidden font-medium outline-hidden transition duration-300 ease-out will-change-transform select-none h-9 text-sm rounded-md px-3.5 active:bg-marketing-surface-faded-bolder" href="/auth/login">
              <div className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-150 ease-out group-hover:opacity-100 rounded-md" style={{"-PointerX":"0px","-PointerY":"0px","top":"-100px","left":"-100px","width":"200px","height":"200px","transform":"translateX(var(--pointer-x)) translateY(var(--pointer-y))","backgroundImage":"radial-gradient(100px circle, hsla(256, 7%, 97%, 0.12), hsla(256, 7%, 97%, 0))"}}>
              </div>
              <span className="relative z-10 flex items-center">Sign in</span>
            </a>
            <a className="group relative inline-flex appearance-none items-center justify-center overflow-hidden font-medium outline-hidden transition duration-300 ease-out will-change-transform select-none h-9 text-sm rounded-md px-3.5 bg-marketing-surface-base-inverse text-marketing-inverse hover:bg-marketing-surface-base-inverse-subtle active:bg-marketing-surface-base-inverse" href="/auth/signup">
              <div className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-150 ease-out group-hover:opacity-100 rounded-md" style={{"-PointerX":"0px","-PointerY":"0px","top":"-100px","left":"-100px","width":"200px","height":"200px","transform":"translateX(var(--pointer-x)) translateY(var(--pointer-y))","backgroundImage":"radial-gradient(100px circle, hsla(256, 7%, 97%, 1), hsla(256, 7%, 97%, 0))"}}>
              </div>
              <span className="relative z-10 flex items-center">Get started</span>
            </a>
          </div>
        </div>
      </div>
    </div>
    <div className="hidden">
      <div className="fixed left-0 z-30 min-h-20 w-full overflow-hidden border-b border-marketing-divider bg-marketing-surface-base lg:pointer-events-none lg:absolute lg:z-20 lg:block! lg:border-none lg:bg-transparent top-0">
        <div>
          <div className="max-h-screen" style={{"position":"relative","-RadixScrollAreaCornerWidth":"0px","-RadixScrollAreaCornerHeight":"0px","overflow":"hidden"}} dir="ltr">
            <div className="ScrollArea-module__CCEEtW__viewport" style={{"overflowX":"hidden","overflowY":"hidden"}}>
              <div style={{"minWidth":"100%","display":"table"}}>
                <div className="container mx-auto max-w-(--breakpoint-xl) px-outer-gutter">
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </header>
  )
}
