// ItscraftNavbar
// Source: https://itscraft.com/
// Category: navbars
// Auto-extracted from production site

export function ItscraftNavbar() {
  return (
  <header className="text-seed-100 pointer-events-auto mx-auto flex w-full shrink-0 items-center justify-between overflow-hidden rounded-lg p-2 pointer-events-none opacity-0">
    <div className="w-full">
      <nav className="hidden md:block">
        <ul className="flex items-center gap-x-2">
          <li>
            <a className="hover:bg-soil-100/15 transition-background-color  flex h-10 w-20 items-center justify-center rounded-sm duration-100 ease-out" href="https://itscraft.com/hire/">
              <span className="font-family-arizona-flare font-[350] text-[16px] leading-[1.18] tracking-[0em]">Hire</span>
            </a>
          </li>
          <li>
            <a className="hover:bg-soil-100/15 transition-background-color  flex h-10 w-20 items-center justify-center rounded-sm duration-100 ease-out" href="https://itscraft.com/move/">
              <span className="font-family-arizona-flare font-[350] text-[16px] leading-[1.18] tracking-[0em]">Move</span>
            </a>
          </li>
        </ul>
      </nav>
    </div>
    <div className="flex w-full justify-center">
      <a className="flex h-10 w-[72px] items-center justify-center md:w-[82px]" href="/">
        <div className="transition-colors duration-100 ease-out">
          {/* SVG icon - 2927 bytes */}
        </div>
      </a>
    </div>
    <div className="flex w-full justify-end">
      <button className="border-seed-100/30 transition-background-color hover:bg-soil-100/3 flex h-10 w-10 cursor-pointer items-center justify-center rounded-sm border p-2 duration-100 ease-out">
        <span className="sr-only">Open menu</span>
        <svg className=" fill-current" width="9" height="14" viewBox="0 0 9 14" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M7.75 12C8.16421 12 8.5 12.3358 8.5 12.75C8.5 13.1642 8.16421 13.5 7.75 13.5H0.75C0.335786 13.5 0 13.1642 0 12.75C0 12.3358 0.335786 12 0.75 12H7.75ZM7.75 6C8.16421 6 8.5 6.33579 8.5 6.75C8.5 7.16421 8.16421 7.5 7.75 7.5H0.75C0.335786 7.5 0 7.16421 0 6.75C0 6.33579 0.335786 6 0.75 6H7.75ZM7.75 0C8.16421 1.28852e-07 8.5 0.335787 8.5 0.75C8.5 1.16421 8.16421 1.5 7.75 1.5H0.75C0.335786 1.5 0 1.16421 0 0.75C0 0.335786 0.335786 0 0.75 0H7.75Z">
          </path>
        </svg>
      </button>
      <button className="border-seed-100/70 text-seed-100 flex hidden h-10 w-10 cursor-pointer items-center justify-center rounded-sm border">
        <span className="sr-only">Close menu</span>
        <svg className=" fill-current" style={{"fillRule":"evenodd","clipRule":"evenodd","strokeLinejoin":"round","strokeMiterlimit":"2"}} width="100%" height="100%" viewBox="0 0 40 40" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:serif="http://www.serif.com/">
          <g transform="matrix(1,0,0,1,14.0002,14.0002)">
            <path style={{"fillRule":"nonzero"}} d="M10.47,0.47C10.762,0.177 11.237,0.177 11.53,0.47C11.823,0.762 11.823,1.237 11.53,1.53L7.06,6L11.53,10.47C11.823,10.762 11.823,11.237 11.53,11.53C11.237,11.823 10.762,11.823 10.47,11.53L6,7.06L1.53,11.53C1.237,11.823 0.762,11.823 0.47,11.53C0.177,11.237 0.177,10.762 0.47,10.47L4.939,6L0.47,1.53C0.177,1.237 0.177,0.762 0.47,0.47C0.762,0.177 1.237,0.177 1.53,0.47L6,4.939L10.47,0.47Z">
            </path>
          </g>
        </svg>
      </button>
    </div>
  </header>
  )
}
