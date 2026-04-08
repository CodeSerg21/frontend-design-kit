// MadeinevolveHero
// Source: https://madeinevolve.com/
// Category: heroes

const slides = [
  {
    name: "Champion",
    image:
      "https://cdn.prod.website-files.com/68b573fb2fbb2acaddf02d02/696f9c9574b6275d610df1ce_champion.webp",
    srcSet:
      "https://cdn.prod.website-files.com/68b573fb2fbb2acaddf02d02/696f9c9574b6275d610df1ce_champion-p-500.webp 500w, https://cdn.prod.website-files.com/68b573fb2fbb2acaddf02d02/696f9c9574b6275d610df1ce_champion-p-800.webp 800w, https://cdn.prod.website-files.com/68b573fb2fbb2acaddf02d02/696f9c9574b6275d610df1ce_champion-p-1080.webp 1080w, https://cdn.prod.website-files.com/68b573fb2fbb2acaddf02d02/696f9c9574b6275d610df1ce_champion-p-1600.webp 1600w, https://cdn.prod.website-files.com/68b573fb2fbb2acaddf02d02/696f9c9574b6275d610df1ce_champion.webp 1920w",
    partner: "Champion",
    year: "2025",
    platform: "SHOPIFY PLUS",
    href: "/projects/champion",
    kpis: [
      "Conversion Rate +0.8% increase",
      "Bounce Rate -12.4% decrease",
      "Organic Search Traffic +2.7% growth",
      "Average Time on Site +13.1% increase",
    ],
    services: [
      "Brand Audit",
      "Design UX/UI",
      "App Development",
      "App Integration",
      "Shopify Plus Development",
      "Marketing Strategy & Consulting",
      "CRO Testing",
      "System Integration",
      "SEO Optimization",
      "AI-Powered Automation",
    ],
  },
  {
    name: "Benetton",
    image:
      "https://cdn.prod.website-files.com/68b573fb2fbb2acaddf02d02/696f9cb06e08c276fe60cf07_benetton.webp",
    srcSet:
      "https://cdn.prod.website-files.com/68b573fb2fbb2acaddf02d02/696f9cb06e08c276fe60cf07_benetton-p-500.webp 500w, https://cdn.prod.website-files.com/68b573fb2fbb2acaddf02d02/696f9cb06e08c276fe60cf07_benetton-p-800.webp 800w, https://cdn.prod.website-files.com/68b573fb2fbb2acaddf02d02/696f9cb06e08c276fe60cf07_benetton-p-1080.webp 1080w, https://cdn.prod.website-files.com/68b573fb2fbb2acaddf02d02/696f9cb06e08c276fe60cf07_benetton-p-1600.webp 1600w, https://cdn.prod.website-files.com/68b573fb2fbb2acaddf02d02/696f9cb06e08c276fe60cf07_benetton.webp 1920w",
    partner: "Benetton",
    year: "2025",
    platform: "SHOPIFY PLUS",
    href: "/projects/benetton",
    kpis: [
      "Conversion Rate +0.8% increase",
      "Bounce Rate -12.4% decrease",
      "Organic Search Traffic +2.7% growth",
      "Average Time on Site +13.1% increase",
    ],
    services: [
      "Brand Audit",
      "Design UX/UI",
      "App Development",
      "App Integration",
      "Shopify Plus Development",
      "Marketing Strategy & Consulting",
      "CRO Testing",
      "System Integration",
      "SEO Optimization",
      "AI-Powered Automation",
    ],
  },
  {
    name: "Sotf",
    image:
      "https://cdn.prod.website-files.com/68b573fb2fbb2acaddf02d02/696f9ca1ba36411c06e8458c_sotf.webp",
    srcSet:
      "https://cdn.prod.website-files.com/68b573fb2fbb2acaddf02d02/696f9ca1ba36411c06e8458c_sotf-p-500.webp 500w, https://cdn.prod.website-files.com/68b573fb2fbb2acaddf02d02/696f9ca1ba36411c06e8458c_sotf-p-800.webp 800w, https://cdn.prod.website-files.com/68b573fb2fbb2acaddf02d02/696f9ca1ba36411c06e8458c_sotf-p-1080.webp 1080w, https://cdn.prod.website-files.com/68b573fb2fbb2acaddf02d02/696f9ca1ba36411c06e8458c_sotf-p-1600.webp 1600w, https://cdn.prod.website-files.com/68b573fb2fbb2acaddf02d02/696f9ca1ba36411c06e8458c_sotf.webp 1920w",
    partner: "Sotf",
    year: "2025",
    platform: "Custom",
    href: "/projects/sotf",
    kpis: [
      "Conversion Rate +0.8% increase",
      "Bounce Rate -12.4% decrease",
      "Organic Search Traffic +2.7% growth",
      "Average Time on Site +13.1% increase",
    ],
    services: [
      "Brand Strategy",
      "Visual Identity",
      "UX / UI Design",
      "Market Positioning",
      "Brand Audit",
      "Art Direction",
      "Development Support",
      "Figma Alignment",
    ],
  },
];

export function MadeinevolveHero() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-black text-white">
      {/* Background slider images */}
      <div className="absolute inset-0">
        <div className="relative h-full w-full">
          {slides.map((slide, i) => (
            <div
              key={slide.name}
              className={`absolute inset-0 transition-opacity duration-700 ${
                i === 0 ? "opacity-100" : "opacity-0"
              }`}
            >
              <img
                alt={slide.name}
                loading={i === 0 ? "eager" : "lazy"}
                src={slide.image}
                srcSet={slide.srcSet}
                sizes="(max-width: 1919px) 100vw, 1920px"
                className="h-full w-full object-cover"
              />
            </div>
          ))}
        </div>

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Top bar with services */}
      <div className="relative z-10 flex items-end justify-between border-b border-white/20 px-6 pt-28 pb-4 md:px-10 lg:px-16">
        <div className="md:hidden">
          <p className="text-[11px] uppercase tracking-widest text-white/70">
            Brand Direction
          </p>
        </div>

        <div className="hidden md:block">
          <div className="space-y-1">
            <div className="flex items-baseline gap-3">
              <h1 className="text-lg font-light leading-tight tracking-tight">
                We are an
              </h1>
              <h1 className="text-lg font-light leading-tight tracking-tight">
                eCommerce
              </h1>
            </div>
            <div className="flex items-baseline gap-3">
              <h1 className="pl-12 text-lg font-light leading-tight tracking-tight">
                Innovation
              </h1>
              <h1 className="text-lg font-light leading-tight tracking-tight">
                Agency
              </h1>
            </div>
          </div>
        </div>

        <div className="hidden md:block">
          <p className="text-[11px] uppercase tracking-widest text-white/70">
            Performance Marketing
          </p>
        </div>

        <div className="md:hidden">
          <p className="text-[11px] uppercase tracking-widest text-white/70">
            Advanced Tech
          </p>
        </div>
      </div>

      {/* Main heading area */}
      <div className="relative z-10 flex flex-col justify-end px-6 pt-[30vh] pb-12 md:px-10 md:pb-16 lg:px-16 lg:pb-20">
        {/* Mobile description */}
        <div className="mb-8 max-w-md space-y-2 md:mb-12">
          <p className="text-[11px] uppercase tracking-widest text-white/60">
            hello@madeinevolve.com
          </p>
          <p className="text-[11px] uppercase tracking-widest text-white/60">
            Modena, EST 2008
          </p>
          <div className="mt-4">
            <p className="max-w-sm text-sm leading-relaxed text-white/80">
              Made in Evolve is a digital studio that blends strategy, design,
              and technology to craft meaningful eCommerce experiences.
            </p>
          </div>
        </div>

        {/* Hero headline */}
        <h1 className="text-[clamp(3rem,10vw,9rem)] font-bold uppercase leading-[0.9] tracking-tighter">
          Ecommerce
          <br />
          Innovation
          <br />
          Agency
        </h1>
      </div>

      {/* Slide indicators */}
      <div className="absolute bottom-8 right-6 z-10 flex gap-4 md:right-10 lg:right-16">
        {slides.map((slide, i) => (
          <button
            key={slide.name}
            className="group flex flex-col items-center gap-2"
          >
            <span
              className={`text-[10px] uppercase tracking-widest transition-opacity ${
                i === 0 ? "opacity-100" : "opacity-50"
              }`}
            >
              ({String(i + 1).padStart(2, "0")})
            </span>
            <div className="relative h-0.5 w-8 overflow-hidden bg-white/20">
              <div
                className={`absolute inset-0 bg-white transition-transform duration-700 ${
                  i === 0 ? "translate-x-0" : "-translate-x-full"
                }`}
              />
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}