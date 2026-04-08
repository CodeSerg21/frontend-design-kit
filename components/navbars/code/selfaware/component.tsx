// SelfawareNavbar
// Source: https://selfaware.studio/
// Category: navbars
// Auto-extracted from production site

export function SelfawareNavbar() {
  return (
  <header className="sticky bg-bg top-0 inset-x-0 flex justify-between items-center h-50 l:h-[clamp(50px,7.8rem,7.8rem)] l:px-10 z-7 transition-transform ease-out-quint duration-500">
    <a className="h-50 px-15 flex pointer-events-auto" href="/">
      <h1 className="sr-only">Self Aware</h1>
      {/* SVG icon - 2109 bytes */}
    </a>
    <button className="h-50 px-15 flex items-center pointer-events-auto">
      <div className="sr-only">Menu</div>
      <div className="font-adieu text-14 l:text-[clamp(14px,1.8rem,1.8rem)] tracking-6 leading-100 uppercase relative overflow-hidden pl-20">
        <div className="will-change-transform js-labels" aria-hidden="true">Menu</div>
        <div className="absolute bottom-full right-0 will-change-transform js-labels" aria-hidden="true">Close</div>
      </div>
    </button>
  </header>
  )
}
