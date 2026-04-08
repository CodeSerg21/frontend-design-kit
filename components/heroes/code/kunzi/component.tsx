// KunziHero
// Source: https://www.kunzigroup.com/
// Category: heroes
// Style: Large typographic hero with background K watermark, rounded image, scroll indicator
// Tailwind-native — copy-paste ready

export function KunziHero() {
  return (
    <section className="relative w-full overflow-hidden bg-white pb-16 md:pb-24">
      {/* Background K watermark */}
      <div
        className="pointer-events-none absolute inset-0 bg-no-repeat bg-center bg-contain opacity-[0.03]"
        style={{
          backgroundImage:
            "url('https://www.kunzigroup.com/hubfs/raw_assets/public/Dmep%20-%20Kunzi%202022%20Theme/dist/images/kunzi-k.svg')",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-5">
        {/* Hero text */}
        <div className="pt-20 md:pt-32 overflow-hidden">
          <h1 className="text-[clamp(3rem,10vw,7rem)] font-bold leading-[0.95] tracking-tight text-black">
            <span className="block">
              Proud<strong className="text-red-600">.</strong>
            </span>
            <span className="block">
              Family<strong className="text-red-600">.</strong>
            </span>
            <span className="block">
              Company<strong className="text-red-600">.</strong>
              <span className="ml-4 inline-block align-baseline text-sm md:text-base font-semibold tracking-normal text-neutral-500">
                Since 1936
              </span>
            </span>
          </h1>
        </div>

        {/* Hero image */}
        <div className="mt-8 md:mt-12">
          {/* Desktop image */}
          <img
            src="https://www.kunzigroup.com/hubfs/sfondoVic.jpg"
            alt="Kunzi headquarters"
            className="hidden md:block w-full rounded-2xl object-cover object-left-bottom h-[50vh] md:h-[60vh]"
          />
          {/* Mobile image */}
          <img
            src="https://www.kunzigroup.com/hubfs/mobile%20vic.jpg"
            alt="Kunzi headquarters"
            className="md:hidden w-full rounded-2xl object-cover object-left-bottom h-[50vh]"
          />
        </div>
      </div>

      {/* Scroll down indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2">
        <button
          type="button"
          aria-label="Scroll down"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-black text-black hover:bg-black hover:text-white transition-colors"
        >
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M6 1v10M1 6l5 5 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </section>
  )
}
