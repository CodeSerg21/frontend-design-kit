// SuteraNavbar
// Source: https://www.sutera.ch/
// Category: navbars
// Style: Swiss minimalist, fixed header with centered CTA and local time

export function SuteraNavbar() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-5 pt-2.5 md:px-6 md:pt-6 md:items-start">
      {/* Logo / Wordmark */}
      <div className="md:flex-1">
        <div className="text-black text-[5.08svw] leading-[0.9] md:text-[2.39svw] lg:text-[1.15svw]">
          Sutera
        </div>
      </div>

      {/* Center CTA */}
      <div className="md:flex-1 md:flex md:justify-center">
        <div className="border border-black rounded-sm p-[0.25em] pb-[0.18em] text-[4.07svw] md:text-[1.91svw] lg:text-[0.92svw] cursor-pointer leading-none">
          Change Reality
        </div>
      </div>

      {/* Local Time - tablet/desktop only */}
      <div className="flex-1 hidden md:flex md:justify-end">
        <div className="leading-none text-right">
          <span className="text-[#9e9e9e]">Local Time</span>
          <br />
          <span className="text-black">ZUR 14:30</span>
        </div>
      </div>
    </header>
  )
}
