// MadeinevolveNavbar
// Source: https://madeinevolve.com/
// Category: navbars
// Converted to React + Tailwind from production site

export function MadeinevolveNavbar() {
  return (
    <header className="relative w-full min-h-screen bg-[#0d0d0d] text-white overflow-hidden">
      {/* Hero background slider */}
      <div className="absolute inset-0 z-0">
        {/* Slide indicators */}
        <div className="absolute top-6 left-6 z-20 flex gap-4">
          {["(01)", "(02)", "(03)"].map((tag, i) => (
            <button
              key={i}
              className={`text-[11px] uppercase tracking-widest transition-opacity duration-300 cursor-pointer ${
                i === 0 ? "opacity-100" : "opacity-50 hover:opacity-100"
              }`}
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Background images (stacked, first visible) */}
        <div className="absolute inset-0">
          <img
            src="https://cdn.prod.website-files.com/68b573fb2fbb2acaddf02d02/696f9c9574b6275d610df1ce_champion.webp"
            alt=""
            className="w-full h-full object-cover"
            sizes="(max-width: 1919px) 100vw, 1920px"
            srcSet="https://cdn.prod.website-files.com/68b573fb2fbb2acaddf02d02/696f9c9574b6275d610df1ce_champion-p-500.webp 500w, https://cdn.prod.website-files.com/68b573fb2fbb2acaddf02d02/696f9c9574b6275d610df1ce_champion-p-800.webp 800w, https://cdn.prod.website-files.com/68b573fb2fbb2acaddf02d02/696f9c9574b6275d610df1ce_champion-p-1080.webp 1080w, https://cdn.prod.website-files.com/68b573fb2fbb2acaddf02d02/696f9c9574b6275d610df1ce_champion-p-1600.webp 1600w, https://cdn.prod.website-files.com/68b573fb2fbb2acaddf02d02/696f9c9574b6275d610df1ce_champion.webp 1920w"
            loading="lazy"
          />
          {/* Dark overlay */}
          <div className="absolute inset-0 bg-black/40" />
        </div>
      </div>

      {/* Top bar - service category labels */}
      <div className="relative z-10 grid grid-cols-3 gap-4 px-6 md:px-10 lg:px-16 pt-6 md:pt-8 border-b border-white/10 pb-4">
        <div>
          <p className="text-[11px] md:text-xs uppercase tracking-widest text-white/70">
            Brand Direction
          </p>
        </div>
        <div className="text-center">
          <p className="text-[11px] md:text-xs uppercase tracking-widest text-white/70">
            Performance Marketing
          </p>
        </div>
        <div className="text-right">
          <p className="text-[11px] md:text-xs uppercase tracking-widest text-white/70">
            Advanced Tech
          </p>
        </div>
      </div>

      {/* Horizontal divider */}
      <div className="relative z-10 mx-6 md:mx-10 lg:mx-16 h-px bg-white/10" />

      {/* Bottom content - positioned at footer of viewport */}
      <div className="relative z-10 flex flex-col justify-end min-h-[calc(100vh-80px)] px-6 md:px-10 lg:px-16 pb-10 md:pb-16">
        {/* Contact + Description */}
        <div className="mb-8 max-w-md">
          <p className="text-[11px] md:text-xs text-white/50 mb-0.5">
            hello@madeinevolve.com
          </p>
          <p className="text-[11px] md:text-xs text-white/50 mb-4">
            Modena, EST 2008&copy;
          </p>
          <p className="text-sm md:text-base text-white/70 leading-relaxed">
            Made in Evolve&copy; is a digital studio that blends strategy,
            design, and technology to craft meaningful eCommerce experiences.
          </p>
        </div>

        {/* Main heading */}
        <h1 className="text-[clamp(3rem,10vw,10rem)] font-bold leading-[0.9] tracking-[-0.02em] uppercase">
          Ecommerce<br />
          Innovation<br />
          Agency
        </h1>
      </div>
    </header>
  );
}
