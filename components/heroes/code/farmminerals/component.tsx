// FarmmineralsHero
// Source: https://www.farmminerals.com/promo
// Category: heroes

export function FarmmineralsHero() {
  return (
    <div className="relative z-[2] flex items-center justify-center h-screen sticky top-0">
      <section className="relative z-[2] flex items-center justify-center w-screen h-screen overflow-hidden">
        {/* Transition overlay grid lines */}
        <div className="absolute inset-0 z-[3] flex flex-col pointer-events-none w-screen h-screen">
          {[0, 1, 2].map((row) => (
            <div
              key={row}
              className="z-[4] flex justify-between items-start h-[33.3%] w-full pointer-events-none"
            >
              <div className="hidden w-[20%] md:w-[33.333%] h-full bg-[#f4ede6] border-r-[0.08em] border-[#7a835f33]" />
              <div className="w-[20%] md:w-[33.333%] h-full bg-[#f4ede6] border-r-[0.08em] border-[#7a835f33]" />
              <div className="w-[20%] md:w-[33.333%] h-full bg-[#f4ede6] border-r-[0.08em] border-[#7a835f33]" />
              <div className="hidden w-[20%] md:w-[33.333%] h-full bg-[#f4ede6] border-r-[0.08em] border-[#7a835f33]" />
              <div className="hidden md:block w-[20%] md:w-[33.333%] h-full bg-[#f4ede6] border-r-[0.08em] border-[#7a835f33]" />
            </div>
          ))}
        </div>

        {/* Hero content */}
        <div className="absolute inset-0 z-[2] flex flex-col gap-[1em] md:gap-[1.5em] pt-[5em] px-[1em] md:px-[1.88em]">
          {/* Heading + desktop CTA */}
          <div className="flex justify-between items-end">
            <h1 className="text-[3em] md:text-[7em] lg:text-[10em] font-normal leading-[110%] tracking-[-0.02em] text-[#f4ede6] font-['Aeonik',Arial,sans-serif] m-0">
              CropTab&trade;
            </h1>
            <a
              href="#"
              className="hidden md:inline-flex relative backdrop-blur-[12px] bg-white/[0.07] hover:bg-white/10 rounded-[62.5em] py-[0.88em] px-[1.3em] no-underline transition-all duration-300"
            >
              <span className="relative z-[1] flex items-center justify-between gap-[0.63em]">
                <img
                  src="https://cdn.prod.website-files.com/693293123c1384ae5e258a60/693293123c1384ae5e258a92_beige%20dot.svg"
                  alt=""
                  className="w-[0.25em] h-[0.25em] rounded-full"
                />
                <span className="text-[0.9em] leading-[120%] uppercase text-[#f4ede6] font-['Aeonik',Arial,sans-serif]">
                  request access
                </span>
                <img
                  src="https://cdn.prod.website-files.com/693293123c1384ae5e258a60/693293123c1384ae5e258a92_beige%20dot.svg"
                  alt=""
                  className="w-[0.25em] h-[0.25em] rounded-full"
                />
              </span>
            </a>
          </div>

          {/* Divider */}
          <div className="w-full h-px bg-[#d9d1c933]" />

          {/* Description row */}
          <div className="flex justify-between items-start w-full">
            <span className="text-[1em] leading-[130%] uppercase text-[#f4ede6] font-['Aeonik',Arial,sans-serif]">
              Fertilizer, Reinvented.
            </span>
            <div className="w-[12em] md:w-[14em]">
              <span className="text-[1em] leading-[130%] uppercase text-[#f4ede6] font-['Aeonik',Arial,sans-serif]">
                100 kg of fertilizer -- reimagined as a 13 g tablet.
              </span>
            </div>
          </div>

          {/* Lottie animation placeholder */}
          <div className="absolute inset-x-0 bottom-0 flex items-center justify-center h-[60vh] md:h-[80vh] pb-[5em] md:pb-[7em]">
            <div className="w-[14em] md:w-[25em]">
              {/* Replace with your Lottie player or 3D animation */}
            </div>
          </div>

          {/* Bottom text */}
          <div className="absolute bottom-[2em] left-[1em] md:left-[1.88em] flex flex-col gap-[1em] w-[16em] md:w-[17em]">
            <span className="text-[2em] md:text-[2.19em] font-normal leading-[110%] tracking-[-0.02em] text-[#f4ede6] font-['Aeonik',Arial,sans-serif]">
              For Your Crops. For the Planet.
            </span>
            <span className="text-[1em] leading-[130%] uppercase text-[#f4ede6] font-['Aeonik',Arial,sans-serif]">
              Carbon-capsule technology that delivers nutrients with zero waste
              and zero emissions.
            </span>
          </div>

          {/* Mobile-only CTA */}
          <a
            href="#"
            className="md:hidden inline-flex relative backdrop-blur-[12px] bg-white/[0.07] hover:bg-white/10 rounded-[62.5em] py-[0.88em] px-[1.3em] no-underline transition-all duration-300 self-start"
          >
            <span className="relative z-[1] flex items-center justify-between gap-[0.63em]">
              <img
                src="https://cdn.prod.website-files.com/693293123c1384ae5e258a60/693293123c1384ae5e258a92_beige%20dot.svg"
                alt=""
                className="w-[0.25em] h-[0.25em] rounded-full"
              />
              <span className="text-[0.9em] leading-[120%] uppercase text-[#f4ede6] font-['Aeonik',Arial,sans-serif]">
                request access
              </span>
              <img
                src="https://cdn.prod.website-files.com/693293123c1384ae5e258a60/693293123c1384ae5e258a92_beige%20dot.svg"
                alt=""
                className="w-[0.25em] h-[0.25em] rounded-full"
              />
            </span>
          </a>
        </div>

        {/* Background image */}
        <img
          src="https://cdn.prod.website-files.com/68b5b8542c5c0a63b1d91b3b/694827723549065f8eb9e509_bg%202.avif"
          alt=""
          className="absolute z-[1] w-screen h-screen object-cover object-center flex-none max-w-none"
        />
      </section>
    </div>
  );
}
