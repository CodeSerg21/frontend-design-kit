// DrinksomHero
// Source: https://www.drinksom.eu/
// Category: heroes
// Style: Full-bleed red hero, radial glow mask, scroll-animated text reveals
// Tailwind-native — copy-paste ready

export function DrinksomHero() {
  return (
    <section id="hero" className="relative h-[160vh] sm:h-[200vh] lg:h-auto">
      {/* Background image — mobile + desktop variants */}
      <div className="absolute inset-x-0 top-0 -z-10 h-[180vh] overflow-hidden sm:h-[200vh] lg:inset-0 lg:h-full">
        <img
          alt=""
          width={832}
          height={1248}
          className="absolute top-0 h-full max-w-none object-cover lg:hidden"
          style={{ color: "transparent", width: "100%", left: "0%" }}
          src="/heroRed.webp"
        />
        <img
          alt=""
          className="hidden scale-100 object-cover lg:block absolute inset-0 h-full w-full"
          style={{ objectPosition: "50% 15%", color: "transparent" }}
          src="/heroRed.webp"
        />
      </div>

      {/* Top gradient — mobile */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 z-0 lg:hidden"
        style={{
          height: "6rem",
          background: "linear-gradient(to bottom, rgb(160, 20, 7) 0%, rgba(160, 20, 7, 0.6) 40%, rgba(160, 20, 7, 0) 100%)",
        }}
      />

      {/* Bottom gradient — mobile */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[35vh] bg-gradient-to-b from-transparent via-[#ff3a1f]/55 to-[#ff3a1f] md:h-[45vh] md:via-[#ff3a1f]/65 lg:hidden" />

      {/* Bottom gradient — desktop */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-0 hidden h-[40vh] bg-gradient-to-b from-transparent via-[#ff3a1f]/50 to-[#ff3a1f] lg:block" />

      {/* Main hero viewport */}
      <div className="relative h-screen">
        <div className="relative h-full w-full overflow-hidden">
          {/* Radial glow with SVG mask */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 w-[300px] -translate-x-1/2 -translate-y-1/2 sm:top-[170px] sm:translate-y-0 sm:w-[420px] lg:top-[170px] lg:w-[42.8125rem]"
            style={{
              backgroundImage: "radial-gradient(ellipse at center, rgba(255,230,220,0.35) 0%, rgba(255,230,220,0) 75%)",
              WebkitMaskImage: "url('/Union.svg')",
              WebkitMaskRepeat: "no-repeat",
              WebkitMaskPosition: "center",
              WebkitMaskSize: "contain",
              maskImage: "url('/Union.svg')",
              maskRepeat: "no-repeat",
              maskPosition: "center",
              maskSize: "contain",
              aspectRatio: "685 / 848",
            }}
          />

          {/* Text overlays — animate in on scroll */}
          <div className="relative z-10 h-full">
            {/* Left copy */}
            <p className="absolute left-[8%] top-[26%] max-w-[260px] text-left font-diatype-mono text-xs uppercase leading-[1.14] text-white sm:max-w-[320px] lg:left-[25%] lg:top-[418px] lg:max-w-[228px] lg:text-sm lg:font-medium">
              <span className="block lg:hidden">FUNCTIONAL DAILY ELIXIR</span>
              <span className="block lg:hidden">FOR PEAK MENTAL FOCUS AND</span>
              <span className="block lg:hidden">PHYSICAL STAMINA</span>
              <span className="hidden lg:block">PURE FUNCTIONAL ELIXIR</span>
              <span className="hidden lg:block">FOR PEAK MENTAL FOCUS AND</span>
              <span className="hidden lg:block">PHYSICAL STAMINA</span>
            </p>

            {/* Right copy */}
            <p className="absolute right-[8%] top-1/2 max-w-[260px] -translate-y-1/2 text-right font-diatype-mono text-xs uppercase leading-[1.14] text-white sm:max-w-[320px] lg:left-[62%] lg:top-[653px] lg:right-auto lg:translate-y-0 lg:max-w-[228px] lg:text-sm lg:font-medium">
              <span className="block lg:hidden">DAILY RITUAL TO</span>
              <span className="block lg:hidden">UNLOCK VITALITY AND</span>
              <span className="block lg:hidden">YOUR INNER DRIVE</span>
              <span className="hidden lg:block">A DAILY RITUAL DESIGNED TO</span>
              <span className="hidden lg:block">UNLOCK VITALITY AND SUSTAIN</span>
              <span className="hidden lg:block">YOUR INNER DRIVE</span>
            </p>

            {/* Bottom tagline */}
            <div className="absolute bottom-[22%] left-1/2 -translate-x-1/2 text-center lg:bottom-[70px]">
              <p className="max-w-[360px] font-diatype-mono text-xs uppercase leading-[1.14] text-[#FFE6DC] lg:text-sm lg:font-medium">
                CRAFTED FROM NATURAL ORIGINS TO DELIVER HIGH-LEVEL COGNITIVE PERFORMANCE
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Below-fold — blurred title image + subtitle */}
      {/* Mobile */}
      <div className="lg:hidden pb-12">
        <div className="flex justify-center">
          <img
            src="/no_bck/2-blur-text-no-bg.webp"
            alt=""
            aria-hidden="true"
            className="block w-[120vw] max-w-none shrink-0"
          />
        </div>
        <p className="max-w-[25rem] mx-auto mt-24 px-4 text-center font-diatype text-base font-medium leading-[1.14] tracking-[-0.4px] text-[#FFE6DC] sm:max-w-[28rem] sm:text-xl">
          <span className="block">Reclaiming the sacred elixir. Ancient SOMA,</span>
          <span className="block">recoded for human performance.</span>
        </p>
      </div>

      {/* Desktop */}
      <div className="hidden lg:flex lg:flex-col lg:items-center pb-12">
        <img
          src="/no_bck/2-blur-text-no-bg.webp"
          alt=""
          aria-hidden="true"
          className="block w-[85%] xl:w-[75%] 2xl:w-[65%]"
        />
        <p className="max-w-[25rem] mx-auto mt-24 px-4 text-center font-diatype text-base font-medium leading-[1.14] tracking-[-0.4px] text-white sm:max-w-[28rem] sm:text-xl lg:text-xl">
          <span className="block">Reclaiming the sacred elixir. Ancient SOMA,</span>
          <span className="block">recoded for human performance.</span>
        </p>
      </div>
    </section>
  )
}
