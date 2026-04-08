// SohubNavbar
// Source: https://sohub.digital/
// Category: navbars
// Auto-extracted from production site

export function SohubNavbar() {
  return (
  <header className="fixed w-screen pointer-events-none left-0 top-0 px-4 lg:px-12 py-6 lg:py-10 z-997 flex flex-row items-center lg:items-start justify-between">
    <a className="pointer-events-auto header-logo w-20 lg:w-36 block text-black" style={{"color":"#0C1016"}} href="/">
      {/* SVG icon - 2243 bytes */}
    </a>
    <div className="lg:flex flex-col gap-6">
      <div className="flex flex-row items-center gap-5 z-4 pointer-events-auto">
        <a className="p-[0.3rem] select-none will-change-transform group hover:scale-110 transition-transform duration-500 ease-[cubic-bezier(.22,.68,0,1)] rounded-full flex-row items-center hidden lg:flex" style={{"backgroundColor":"#D9E0E3"}} target="_self" href="/contact">
          <span className="text-sm lg:text-lg font-medium uppercase pl-10 pr-8" style={{"color":"#000000"}}>Chat with SOHub</span>
          <span className="relative overflow-hidden flex items-center justify-center w-8 lg:w-12 h-8 lg:h-12 rounded-full" style={{"backgroundColor":"#F0F6F8"}}>
            <span className="block w-1/3 will-change-transform group-hover:translate-x-[250%]  transition-transform duration-500 ease-[cubic-bezier(.22,.68,0,1.5)]" style={{"color":"#000000"}}>
              <svg width="100%" viewBox="0 0 18 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M1 3.26215C1 2.33911 1.79594 1.59084 2.77778 1.59084L15.2222 1.59082C16.2041 1.59082 17 2.33909 17 3.26213V11.6485C17 12.5716 16.2041 13.3198 15.2222 13.3199L11.9989 13.3199C11.7918 13.3199 11.5912 13.3878 11.4318 13.512L8.9962 15.409L6.59291 13.5151C6.43287 13.389 6.23071 13.3199 6.02188 13.3199H2.77778C1.79594 13.3199 1 12.5716 1 11.6486L1 3.26215Z" stroke="currentColor" strokeWidth="1.77778" strokeLinejoin="round">
                </path>
              </svg>
            </span>
            <span className="block w-1/3 will-change-transform absolute -translate-x-[250%] group-hover:translate-x-0  transition-transform duration-500 ease-[cubic-bezier(.22,.68,0,1.5)]" style={{"color":"#000000"}}>
              <svg width="100%" viewBox="0 0 18 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M1 3.26215C1 2.33911 1.79594 1.59084 2.77778 1.59084L15.2222 1.59082C16.2041 1.59082 17 2.33909 17 3.26213V11.6485C17 12.5716 16.2041 13.3198 15.2222 13.3199L11.9989 13.3199C11.7918 13.3199 11.5912 13.3878 11.4318 13.512L8.9962 15.409L6.59291 13.5151C6.43287 13.389 6.23071 13.3199 6.02188 13.3199H2.77778C1.79594 13.3199 1 12.5716 1 11.6486L1 3.26215Z" stroke="currentColor" strokeWidth="1.77778" strokeLinejoin="round">
                </path>
              </svg>
            </span>
          </span>
        </a>
        <button className="p-[0.3rem] will-change-transform group hover:scale-110 transition-transform duration-500 ease-[cubic-bezier(.22,.68,0,1)] rounded-full flex flex-row items-center" style={{"backgroundColor":"#0C1016"}} aria-expanded="false" aria-controls="site-menu">
          <span className="text-sm lg:text-base font-medium uppercase pl-6 lg:pl-10 pr-4 lg:pr-8" style={{"color":"#F0F6F8"}}>
            <span className="block text-wrapper relative overflow-hidden">
              <span className="absolute left-1/2 -translate-x-1/2 top-0 flex transition-transform duration-500 ease-[cubic-bezier(.22,.68,0,1.2)]" style={{"transform":"translateY(0)"}}>Menu</span>
              <span className="flex transition-transform duration-500 ease-[cubic-bezier(.22,.68,0,1.2)]" style={{"transform":"translateY(100%)"}}>close</span>
            </span>
          </span>
          <span className="relative overflow-hidden flex items-center justify-center w-7 lg:w-12 h-7 lg:h-12 rounded-full" style={{"backgroundColor":"#1E242C"}}>
            <span className="block w-1/3 will-change-transform group-hover:rotate-90 transition-transform duration-500 ease-[cubic-bezier(.22,.68,0,1.5)]" style={{"color":"#F0F6F8"}}>
              <svg width="100%" viewBox="0 0 14 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="11.4517" cy="3.41264" r="2.54545" fill="currentColor">
                </circle>
                <circle cx="2.54545" cy="3.41264" r="2.54545" fill="currentColor">
                </circle>
              </svg>
            </span>
          </span>
        </button>
      </div>
      <nav className="w-full right-0 top-20 lg:top-0 fixed lg:relative select-none pointer-events-auto z-3 menu px-4 lg:px-0 will-change-transform" id="site-menu">
        <div className="wrapper rounded-3xl bg-sohub-soft-grey px-6 lg:px-6 py-8 lg:py-12 flex flex-col gap-2">
          <a className="flex group flex-row items-center gap-4 text-3xl lg:text-5xl tracking-7 font-semibold py-1 lg:py-4 rounded-2xl w-full text-sohub-black px-6 hover:bg-sohub-white transition-colors duration-200 ease-out" style={{"color":"#1E232C","pointerEvents":"auto"}} href="/">
            <span className="w-0 group-hover:w-7 transition-[width] duration-300 ease-out hidden lg:block">
              <svg width="100%" viewBox="0 0 45 38" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M24.4118 2L41.5 19.0882L24.4118 36.1765M2.06726e-07 19.0882L40.2794 19.0882" stroke="currentColor" strokeWidth="4.88235">
                </path>
              </svg>
            </span>
            <span>Home</span>
          </a>
          <a className="flex group flex-row items-center gap-4 text-3xl lg:text-5xl tracking-7 font-semibold py-1 lg:py-4 rounded-2xl w-full text-sohub-black px-6 hover:bg-sohub-white transition-colors duration-200 ease-out" style={{"color":"#1E232C","pointerEvents":"auto"}} href="/studio">
            <span className="w-0 group-hover:w-7 transition-[width] duration-300 ease-out hidden lg:block">
              <svg width="100%" viewBox="0 0 45 38" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M24.4118 2L41.5 19.0882L24.4118 36.1765M2.06726e-07 19.0882L40.2794 19.0882" stroke="currentColor" strokeWidth="4.88235">
                </path>
              </svg>
            </span>
            <span>Studio</span>
          </a>
          <a className="flex group flex-row items-center gap-4 text-3xl lg:text-5xl tracking-7 font-semibold py-1 lg:py-4 rounded-2xl w-full text-sohub-black px-6 hover:bg-sohub-white transition-colors duration-200 ease-out" style={{"color":"#1E232C","pointerEvents":"auto"}} href="/work">
            <span className="w-0 group-hover:w-7 transition-[width] duration-300 ease-out hidden lg:block">
              <svg width="100%" viewBox="0 0 45 38" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M24.4118 2L41.5 19.0882L24.4118 36.1765M2.06726e-07 19.0882L40.2794 19.0882" stroke="currentColor" strokeWidth="4.88235">
                </path>
              </svg>
            </span>
            <span>Work</span>
          </a>
          <a className="flex group flex-row items-center gap-4 text-3xl lg:text-5xl tracking-7 font-semibold py-1 lg:py-4 rounded-2xl w-full text-sohub-black px-6 hover:bg-sohub-white transition-colors duration-200 ease-out" style={{"color":"#1E232C","pointerEvents":"auto"}} href="/contact">
            <span className="w-0 group-hover:w-7 transition-[width] duration-300 ease-out hidden lg:block">
              <svg width="100%" viewBox="0 0 45 38" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M24.4118 2L41.5 19.0882L24.4118 36.1765M2.06726e-07 19.0882L40.2794 19.0882" stroke="currentColor" strokeWidth="4.88235">
                </path>
              </svg>
            </span>
            <span>Contact</span>
          </a>
        </div>
      </nav>
    </div>
  </header>
  )
}
