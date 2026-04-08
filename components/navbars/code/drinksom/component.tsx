// DrinksomNavbar
// Source: https://www.drinksom.eu/
// Category: navbars
// Style: Dark minimal, scroll progress bar, dual-state logos, sticky CTA
// Tailwind-native — copy-paste ready

export function DrinksomNavbar() {
  return (
    <header className="pointer-events-none sticky top-0 left-0 right-0 w-full z-50 relative transition-colors duration-300 text-white">
      {/* Scroll progress bar */}
      <div className="absolute left-[20px] right-[20px] top-[12px]">
        <div className="relative h-4 w-full">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "repeating-linear-gradient(to right, rgba(255,255,255,0.35) 0, rgba(255,255,255,0.35) 2px, transparent 2px, transparent 8px)",
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              clipPath: "inset(0 100% 0 0)",
              backgroundImage:
                "repeating-linear-gradient(to right, rgba(255,255,255,0.85) 0, rgba(255,255,255,0.85) 2px, transparent 2px, transparent 8px)",
            }}
          />
        </div>
      </div>

      {/* Desktop logo — left */}
      <div className="absolute left-[20px] top-[49px] hidden lg:block">
        <a href="/#hero" className="pointer-events-auto block">
          <div className="relative flex h-[56px] items-center gap-2 text-white transition-colors duration-300">
            <div className="relative h-[2.5625rem] w-[3.3125rem]">
              <img src="/branding/logo-symbol.svg" alt="" className="absolute inset-0 h-full w-full transition-opacity duration-300 opacity-100" />
              <img src="/branding/logo-symbol-black.svg" alt="" className="absolute inset-0 h-full w-full transition-opacity duration-300 opacity-0" />
            </div>
            <p className="font-diatype text-[28px] uppercase leading-[0.8] tracking-[-1.68px] text-inherit">
              S<span className="tracking-[-2.24px]">&Omacr;</span>M
              <span className="font-diatype text-[14px] relative -top-[10px] left-[3px]">&reg;</span>
            </p>
          </div>
        </a>
      </div>

      {/* Desktop center — brand wordmark */}
      <div className="absolute left-1/2 top-12 -translate-x-1/2 hidden lg:block">
        <div className="relative h-[97px] w-[336px]">
          <p className="absolute left-1/2 top-[62.87px] -translate-x-1/2 font-diatype-mono text-[14px] uppercase leading-[1.2] tracking-[-0.28px] transition-colors duration-300 text-white">
            The Ritual
          </p>
          <a href="/#hero" className="pointer-events-auto absolute left-1/2 top-0 h-[31px] w-[187px] -translate-x-1/2">
            <div className="flex h-full items-baseline">
              <div className="relative h-[30px] w-[110px]">
                <img src="/branding/title-power-container.svg" alt="" className="absolute inset-0 h-full w-full transition-opacity duration-300 opacity-100" />
                <img src="/branding/logo-wordmark-figma.svg" alt="" className="absolute inset-0 h-full w-full transition-opacity duration-300 opacity-0" />
              </div>
              <span className="ml-[4.5px] font-druk text-[31.7px] uppercase leading-normal transition-colors duration-300 text-white">
                Power
              </span>
            </div>
          </a>
          <div className="absolute left-1/2 top-[39px] h-4 w-[336px] -translate-x-1/2">
            <img src="/branding/title-divider.svg" alt="" className="absolute left-1/2 top-1/2 h-[336px] w-4 -translate-x-1/2 -translate-y-1/2 rotate-90 transition-opacity duration-300 opacity-100" />
            <img src="/branding/title-divider-orange.svg" alt="" className="absolute left-1/2 top-1/2 h-[336px] w-4 -translate-x-1/2 -translate-y-1/2 rotate-90 transition-opacity duration-300 opacity-0" />
          </div>
        </div>
      </div>

      {/* Social links + mobile logo */}
      <div className="pointer-events-none fixed left-[20px] right-[20px] top-[49px] z-50 grid grid-cols-[1fr_auto_1fr] items-center lg:flex lg:justify-between lg:top-1/2 lg:-translate-y-1/2">
        <a
          href="https://tiktok.com/@drink.som"
          target="_blank"
          rel="noopener noreferrer"
          className="pointer-events-auto relative inline-block overflow-hidden pb-[3px] font-diatype-mono text-xs uppercase tracking-[-0.42px] transition-colors duration-300 sm:text-sm justify-self-start text-white"
        >
          TikTok
          <span className="pointer-events-none absolute bottom-0 left-0 h-px w-full bg-white transition-[background-color] duration-300" />
        </a>

        {/* Mobile logo */}
        <a href="/#hero" className="pointer-events-auto justify-self-center lg:hidden">
          <div className="relative flex h-[56px] items-center gap-2 text-white scale-[0.9] origin-center transition-colors duration-300">
            <div className="relative h-[2.5625rem] w-[3.3125rem]">
              <img src="/branding/logo-symbol.svg" alt="" className="absolute inset-0 h-full w-full transition-opacity duration-300 opacity-100" />
              <img src="/branding/logo-symbol-black.svg" alt="" className="absolute inset-0 h-full w-full transition-opacity duration-300 opacity-0" />
            </div>
            <p className="font-diatype text-[28px] uppercase leading-[0.8] tracking-[-1.68px] text-inherit">
              S<span className="tracking-[-2.24px]">&Omacr;</span>M
              <span className="font-diatype text-[14px] relative -top-[10px] left-[3px]">&reg;</span>
            </p>
          </div>
        </a>

        <a
          href="https://instagram.com/drink.som"
          target="_blank"
          rel="noopener noreferrer"
          className="pointer-events-auto relative inline-block overflow-hidden pb-[3px] font-diatype-mono text-xs uppercase tracking-[-0.42px] transition-colors duration-300 sm:text-sm justify-self-end text-white"
        >
          Instagram
          <span className="pointer-events-none absolute bottom-0 left-0 h-px w-full bg-white transition-[background-color] duration-300" />
        </a>
      </div>

      {/* Desktop CTA — top right */}
      <div className="fixed right-[20px] top-[48px] hidden lg:block">
        <button className="pointer-events-auto group relative h-[58px] w-[150px] rounded font-diatype-mono text-sm uppercase tracking-[-0.42px] transition-[background-color,color] duration-300 ease-out bg-white text-[#0e0f11]">
          <span className="absolute inset-0 flex items-center justify-center gap-1.5">
            <img src="/branding/cta-line.svg" alt="" className="h-2.5 w-px transition-[filter] duration-300" />
            <span className="relative block h-[1.16em] overflow-hidden whitespace-nowrap leading-[1.16]">
              <span className="block">JOIN WAITLIST</span>
              <span className="absolute left-0 top-full block">JOIN WAITLIST</span>
            </span>
            <span className="inline-flex h-[1.16em] w-[1em] items-center justify-center text-[#0e0f11] transition-transform duration-[600ms] ease-[cubic-bezier(0.25,0.46,0.45,0.94)]">
              &rarr;
            </span>
          </span>
        </button>
      </div>

      {/* Mobile CTA — bottom center */}
      <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 lg:hidden transition-opacity duration-300 ease-out">
        <button className="pointer-events-auto group flex h-[58px] items-center justify-center gap-1.5 rounded px-3.5 font-diatype-mono text-sm uppercase tracking-[-0.42px] shadow-lg transition-[background-color,color] duration-300 ease-out bg-white text-[#0e0f11]">
          <span className="relative block h-[1.16em] overflow-hidden whitespace-nowrap leading-[1.16]">
            <span className="block">JOIN WAITLIST</span>
            <span className="absolute left-0 top-full block">JOIN WAITLIST</span>
          </span>
          <span className="inline-flex h-[1.16em] w-[1em] items-center justify-center transition-transform duration-[600ms] ease-[cubic-bezier(0.25,0.46,0.45,0.94)]">
            &rarr;
          </span>
        </button>
      </div>
    </header>
  )
}
