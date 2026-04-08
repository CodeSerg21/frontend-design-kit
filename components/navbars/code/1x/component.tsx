// 1xNavbar
// Source: https://www.1x.tech/
// Category: navbars
// Auto-extracted from production site

export function 1xNavbar() {
  return (
  <header className="h-[52px] px-[20px] fixed w-full z-[99] transition-all duration-300  group border-b-[1px] opacity-0 lg:py-[0px] lg:h-[60px] lg:px-[32px] xl:px-[0px] border-b-[#0000]">
    <div className="flex justify-between items-center h-full relative xl:w-[2036px] xl:mx-auto xl:px-[32px]">
      <a className="lg:h-full lg:flex lg:justify-center lg:items-center" aria-label="Home" href="/">
        <div className="relative">
          {/* SVG icon - 2341 bytes */}
          {/* SVG icon - 2372 bytes */}
        </div>
      </a>
      <button className="w-[24px] flex justify-between gap-y-[5px] flex-col lg:hidden">
        <span className="w-full h-[1.5px] bg-neoGrey block rounded-full transition-[background-color,transform]  duration-300 !bg-black/[0.72] !bg-black/[0.72]">
        </span>
        <span className="w-full h-[1.5px] bg-neoGrey block rounded-full transition-[background-color,transform]  duration-300 !bg-black/[0.72]">
        </span>
      </button>
      <nav className="hidden lg:self-end lg:absolute lg:top-[50%] lg:translate-y-[-50%] lg:left-[50%]  lg:translate-x-[-50%] lg:block">
        <div className="flex gap-x-[40px] font-medium uppercase text-[11px] leading-[20px] tracking-[0.08em] h-fit items-center text-neoFrost transition-colors duration-300 !text-black/[0.72]">
          <div className="flex gap-x-[50px]">
            <a className="block relative whitespace-nowrap font-medium transition-opacity duration-200 opacity-50 hover:opacity-100 opacity-60" href="/neo">Neo</a>
            <a className="block relative whitespace-nowrap font-medium transition-opacity duration-200 opacity-50 hover:opacity-100 opacity-60" href="/ai">AI</a>
            <a className="block relative whitespace-nowrap font-medium transition-opacity duration-200 opacity-50 hover:opacity-100 opacity-60" href="/discover">Stories</a>
            <a className="block relative whitespace-nowrap font-medium transition-opacity duration-200 opacity-50 hover:opacity-100 opacity-60" href="/careers">Careers</a>
            <a className="block relative whitespace-nowrap font-medium transition-opacity duration-200 opacity-50 hover:opacity-100 opacity-60" href="/about">About</a>
            <a className="block relative whitespace-nowrap font-medium transition-opacity duration-200 opacity-50 hover:opacity-100 opacity-60" target="_blank" rel="noopener noreferrer" href="https://1x.shop">Shop</a>
          </div>
        </div>
      </nav>
      <a className="whitespace-nowrap font-medium uppercase  text-[11px] leading-[20px] tracking-[0.08em]  text-white hidden  hover:opacity-50 [transition:opacity_0.3s,color_0.3s] lg:block !text-black/[0.72]" href="/order">Order</a>
    </div>
  </header>
  )
}
