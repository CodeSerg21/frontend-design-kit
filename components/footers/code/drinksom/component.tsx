// DrinksomFooter
// Source: https://www.drinksom.eu/
// Category: footers
// Style: Orange-to-red gradient, sun visual, "Beyond" watermark, badge row, glass bar
// Tailwind-native — copy-paste ready

export function DrinksomFooter() {
  return (
    <footer className="relative m-0 w-full overflow-clip bg-white p-0" role="contentinfo">
      {/* ===== DESKTOP FOOTER ===== */}
      <div
        className="relative hidden w-full md:block"
        style={{
          minHeight: "calc(var(--watermark-top) + var(--watermark-block-height) + var(--watermark-bar-gap) + var(--bar-height) + var(--bar-bottom) + var(--consistency-section-height))",
          "--watermark-size": "clamp(7rem, 11vw, 13rem)",
          "--watermark-top": "clamp(22rem, 28vw, 42rem)",
          "--watermark-bar-gap": "clamp(2rem, 4vw, 5rem)",
          "--watermark-block-height": "calc(var(--watermark-size) * 3)",
          "--bar-height": "3.625rem",
          "--bar-bottom": "clamp(1.5rem, 3vw, 3rem)",
          "--consistency-section-height": "clamp(20rem, 33.54vw, 644px)",
        } as React.CSSProperties}
      >
        {/* Sun background */}
        <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
          <img
            src="/footer-sun.webp"
            alt=""
            aria-hidden="true"
            className="absolute left-1/2 -translate-x-1/2"
            style={{
              width: "140%",
              maxWidth: "none",
              height: "250%",
              top: "-13%",
              maskImage: "linear-gradient(to bottom, transparent 0%, black 5%)",
              WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, black 5%)",
            }}
          />
        </div>

        {/* "BEYOND" watermark text */}
        <div
          className="absolute left-1/2 z-[1] w-[min(117.25rem,100%)] -translate-x-1/2"
          style={{ top: "var(--watermark-top)", height: "var(--watermark-block-height)" }}
        >
          <img
            alt=""
            aria-hidden="true"
            loading="lazy"
            width={1876}
            height={621}
            className="absolute left-0 top-0 w-auto"
            src="/beyond.webp"
          />
        </div>

        {/* Glass navigation bar */}
        <div
          className="absolute left-1/2 z-50 h-[3.625rem] w-[min(58.25rem,calc(100%-2rem))] -translate-x-1/2 rounded border border-white/16 bg-white/16 font-diatype-mono text-sm uppercase leading-[1.16] tracking-[-0.02625rem] text-white backdrop-blur-sm"
          style={{ top: "calc(var(--watermark-top) + var(--watermark-block-height) + var(--watermark-bar-gap))" }}
        >
          {/* Contacts button */}
          <div className="absolute left-[1.1875rem] top-1/2 -translate-y-1/2">
            <button type="button" className="cursor-pointer transition-opacity hover:opacity-80">
              CONTACTS
            </button>
          </div>

          {/* Center nav links */}
          <nav
            aria-label="Footer navigation"
            className="absolute left-1/2 top-1/2 flex flex-nowrap -translate-x-1/2 -translate-y-1/2 items-center gap-4"
          >
            <a href="/tos#privacy" className="whitespace-nowrap transition-opacity hover:opacity-80">PRIVACY POLICY</a>
            <a href="/tos#refund" className="whitespace-nowrap transition-opacity hover:opacity-80">REFUND POLICY</a>
            <a href="/tos#shipping" className="whitespace-nowrap transition-opacity hover:opacity-80">SHIPPING POLICY</a>
            <a href="/tos#terms" className="whitespace-nowrap transition-opacity hover:opacity-80">TERMS OF SERVICE</a>
          </nav>

          {/* Credit */}
          <a
            href="https://www.rawlab.co/"
            target="_blank"
            rel="noopener noreferrer"
            className="absolute right-[1.3125rem] top-1/2 -translate-y-1/2 text-right transition-opacity hover:opacity-80"
          >
            <span className="text-white/40">WEBSITE BY</span>
            <span> .RAW</span>
          </a>
        </div>

        {/* Bottom badge section */}
        <div
          className="absolute inset-x-0 bottom-0 z-[2] flex flex-col items-center justify-center"
          style={{
            height: "var(--consistency-section-height)",
            background: "linear-gradient(180deg, transparent 0%, rgba(160, 20, 7, 0.6) 30%, rgb(160, 20, 7) 100%)",
          }}
        >
          <div className="flex items-center gap-[clamp(0.25rem,0.4vw,0.5rem)]">
            {[1, 2, 3, 4, 5].map((n) => (
              <img key={n} src={`/badges/badge-${n}.svg`} alt="" className="h-10 w-8" />
            ))}
          </div>
          <div className="mt-4 text-center font-diatype-mono text-sm uppercase leading-[1.16] tracking-[-0.02625rem] text-white/60">
            <p>Consistency is the ritual.</p>
            <p>Ritual is SOM.</p>
          </div>
        </div>
      </div>

      {/* ===== MOBILE FOOTER ===== */}
      <div className="relative w-full md:hidden" style={{ height: "96rem" }}>
        {/* Sun background */}
        <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
          <img
            src="/footer-sun.webp"
            alt=""
            aria-hidden="true"
            className="absolute"
            style={{
              width: "300%",
              maxWidth: "none",
              height: "100rem",
              bottom: "-10rem",
              left: "50%",
              transform: "translateX(-50%)",
            }}
          />
        </div>

        {/* "BEYOND" watermark — mobile */}
        <div
          className="absolute left-0 right-0 z-[1] flex flex-col items-center gap-[2px] px-4"
          style={{ bottom: "calc(calc(20rem + clamp(1.5rem, 4vw, 2.5rem)) + 8rem + 2.5rem)" }}
          aria-hidden="true"
        >
          <img src="/Beyond/Beyond text@2x.webp" alt="" className="w-[90vw] max-w-[342px] h-auto" />
          <img src="/Beyond/Always text@2x.webp" alt="" className="w-[90vw] max-w-[342px] h-auto" />
          <img src="/Beyond/State of mind text@2x.webp" alt="" className="w-[90vw] max-w-[340px] h-auto self-center" />
        </div>

        {/* Glass card — mobile */}
        <div
          className="absolute left-1/2 z-50 h-32 w-[min(21.4375rem,calc(100%-2rem))] -translate-x-1/2 rounded border border-white/16 bg-white/16 font-diatype-mono text-sm uppercase leading-[1.16] tracking-[-0.02625rem] text-white backdrop-blur-sm"
          style={{ bottom: "calc(calc(20rem + clamp(1.5rem, 4vw, 2.5rem)) + env(safe-area-inset-bottom))" }}
        >
          <nav aria-label="Footer navigation" className="absolute left-5 top-5">
            <a href="/tos#privacy" className="block transition-opacity hover:opacity-80">PRIVACY POLICY</a>
            <a href="/tos#refund" className="block mt-[0.375rem] transition-opacity hover:opacity-80">REFUND POLICY</a>
            <a href="/tos#shipping" className="block mt-[0.375rem] transition-opacity hover:opacity-80">SHIPPING POLICY</a>
            <a href="/tos#terms" className="block mt-[0.375rem] transition-opacity hover:opacity-80">TERMS OF SERVICE</a>
          </nav>

          <button type="button" className="absolute right-[1.3125rem] top-5 cursor-pointer text-right transition-opacity hover:opacity-80">
            CONTACTS
          </button>
          <span className="absolute right-[1.3125rem] top-[4.5rem] text-right text-white/32">&copy;SOM. 2026</span>
          <a
            href="https://www.rawlab.co/"
            target="_blank"
            rel="noopener noreferrer"
            className="absolute right-[1.3125rem] top-[6.125rem] text-right transition-opacity hover:opacity-80"
          >
            <span className="text-white/40">WEBSITE BY</span>
            <span> .RAW</span>
          </a>
        </div>

        {/* Bottom badge section — mobile */}
        <div
          className="absolute inset-x-0 bottom-0 z-[2] flex h-80 flex-col items-center justify-center px-4"
          style={{
            background: "linear-gradient(180deg, transparent 0%, rgba(160, 20, 7, 0.6) 30%, rgb(160, 20, 7) 100%)",
          }}
        >
          <div className="flex items-center gap-2">
            {[1, 2, 3, 4, 5].map((n) => (
              <img key={n} src={`/badges/badge-${n}.svg`} alt="" className="h-8 w-[26px]" />
            ))}
          </div>
          <div className="mt-4 text-center font-diatype-mono text-[0.6875rem] uppercase leading-[1.16] tracking-[-0.02625rem] text-white/60">
            <p>Consistency is the ritual.</p>
            <p>Ritual is SOM.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
