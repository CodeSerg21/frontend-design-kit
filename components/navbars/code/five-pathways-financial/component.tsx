// FivePathwaysFinancialNavbar
// Source: https://fivepathways.com/
// Category: navbars
// Auto-extracted from production site

export function FivePathwaysFinancialNavbar() {
  return (
  <header className="sh text-16 absolute top-0 left-0 w-full z-[1000] py-20 s:py-40 js-sh s:fixed">
    <div className="sh__content site-max flex justify-between items-center">
      <a className="relative z-3 nuxt-link-exact-active nuxt-link-active" href="/" aria-current="page">
        {/* SVG icon - 4776 bytes */}
      </a>
      <div className="hidden m:flex gap-x-20">
        <a className="btn whitespace-nowrap" href="/virtual-office">
          <div className="btn__content">
            Schedule a meeting
            <img className="btn__arrow h-[1.7rem] w-auto ml-13" src="/arrow.svg" alt />
          </div>
        </a>
        <button className="btn" type="button" aria-label="Question Jar">
          <div className="btn__content w-[4.6rem] h-[4.6rem] flex items-center !justify-center !p-0">
            <img className="w-[1.1rem] h-auto ml-2" src="/q-mark.png" alt />
          </div>
        </button>
      </div>
      <button className="block s:hidden menu-toggle fixed top-20 right-20 z-3" type="button">
        <figure className="select-none menu-toggle__content h-[3.5rem] w-[6rem] border rounded-[.25rem] bg-white relative z-2">
          <span>
            <div className="absolute inset-6 media-contain pointer-events-none">
              <img src="/menu-open.png" alt draggable="false" />
            </div>
          </span>
        </figure>
      </button>
    </div>
  </header>
  )
}
