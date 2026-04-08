// BrethenDesignCoNavbar
// Source: https://www.brethrendesignco.com/
// Category: navbars
// Auto-extracted from production site

export function BrethenDesignCoNavbar() {
  return (
  <header className="px-4 md:px-8 lg:px-10 py-8 lg:py-10 h-[110px] md:h-[141px] lg:h-[157px] absolute top-0 left-0 right-0 z-[100]">
    <div className="flex items-center justify-between">
      <div className="w-[87px] md:w-[150px] z-[102]">
        <button className="flex justify-start items-center cursor-pointer gap-[6px] rounded-full py-3 px-4 md:px-6 bg-white">
          <span className="text-black  font-heading uppercase text-base md:text-[20px] leading-[130%]">Menu</span>
          <span className="font-icomoon icon-plus hidden md:block text-base md:text-[22px] text-black transition-transform duration-300">
          </span>
        </button>
      </div>
      <div className="fixed inset-0 z-[100] bg-white/0 transition-opacity duration-300 opacity-0 pointer-events-none">
      </div>
      <a className="cursor-pointer" aria-label="Return to Brethren Design Co. Homepage" href="/">
        {/* SVG icon - 18556 bytes */}
      </a>
      <div className="flex justify-end items-center w-[87px] md:w-[150px]">
        <button className="relative flex items-center gap-1 group p-2 cursor-pointer h-[46px] md:h-[52px]" aria-label="Cart Button">
          <i className="font-icomoon icon-cart text-3xl md:text-4xl group-hover:-rotate-12 transition-all duration-300 ease-in-out">
          </i>
          <div className="hidden md:flex rounded-full bg-black-900 border-3 border-[var(--color-border)] items-center justify-center px-2 py-1.5 min-w-[2ch] group-hover:bg-pink-800 transition-all duration-300 ease-in-out">
            <span className="cart-count font-body font-normal uppercase text-sm sm:text-[1rem] md:text-[1.25rem] text-[var(--color-text-base)] group-hover:text-black transition-all duration-300 ease-in-out">0</span>
          </div>
          <div className="block md:hidden min-w-[1ch]">
            <span className="cart-count font-body font-normal uppercase text-sm sm:text-[1rem] md:text-[1.25rem]">0</span>
          </div>
        </button>
      </div>
    </div>
  </header>
  )
}
