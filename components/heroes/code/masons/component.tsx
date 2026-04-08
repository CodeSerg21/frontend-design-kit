// MasonsHero
// Source: https://www.masons.it/
// Category: heroes
// Style: Full-bleed hero image, gradient overlay, centered text with dual CTA buttons
// Tailwind-native — copy-paste ready

export function MasonsHero() {
  return (
    <section className="relative w-full h-screen overflow-hidden">
      {/* Gradient overlay — dark bottom fading to transparent top */}
      <div
        className="absolute inset-0 z-10"
        style={{
          background: "linear-gradient(to top, rgba(34, 34, 34, 0.15), rgba(34, 34, 34, 0))",
        }}
      />

      {/* Hero image */}
      <img
        src="//masons.it/cdn/shop/files/Masons_ss26_1.jpg?v=1774260660&width=3840"
        alt="Masons SS26 Collection"
        className="absolute inset-0 w-full h-full object-cover"
        style={{ objectPosition: "60.8% 32.2%" }}
        srcSet="//masons.it/cdn/shop/files/Masons_ss26_1.jpg?v=1774260660&width=832 832w, //masons.it/cdn/shop/files/Masons_ss26_1.jpg?v=1774260660&width=1200 1200w, //masons.it/cdn/shop/files/Masons_ss26_1.jpg?v=1774260660&width=1600 1600w, //masons.it/cdn/shop/files/Masons_ss26_1.jpg?v=1774260660&width=1920 1920w, //masons.it/cdn/shop/files/Masons_ss26_1.jpg?v=1774260660&width=2560 2560w, //masons.it/cdn/shop/files/Masons_ss26_1.jpg?v=1774260660&width=3840 3840w"
        sizes="100vw"
        loading="eager"
      />

      {/* Content overlay */}
      <div className="relative z-20 flex flex-col items-center justify-end h-full pb-16 px-6 text-center text-white">
        {/* Heading */}
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-light uppercase tracking-wider mb-6">
          NUOVA COLLEZIONE SS26
        </h1>

        {/* CTA buttons */}
        <div className="flex items-center gap-4 mb-6">
          <a
            href="/collections/spring-summer-uomo"
            className="inline-block border border-white px-8 py-3 text-xs uppercase tracking-[0.2em] text-white hover:bg-white hover:text-black transition-all duration-300"
          >
            Uomo
          </a>
          <a
            href="/collections/spring-summer-donna"
            className="inline-block border border-white px-8 py-3 text-xs uppercase tracking-[0.2em] text-white hover:bg-white hover:text-black transition-all duration-300"
          >
            Donna
          </a>
        </div>

        {/* Subtext */}
        <p className="text-sm md:text-base font-light tracking-wide max-w-md">
          Scopri ora la nuova collezione: passione artigianale dal 1974
        </p>
      </div>
    </section>
  )
}
