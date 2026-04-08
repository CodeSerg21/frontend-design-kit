// TrucknrollHero
// Source: https://trucknroll.com/
// Category: heroes
// Converted to React + Tailwind from production site

export function TrucknrollHero() {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 px-6 md:px-10 lg:px-16 pb-16 md:pb-24 bg-[#0a0a0a] text-white">
      {/* Left column - Image + Description */}
      <div className="flex flex-col gap-8">
        {/* Hero image */}
        <div className="relative aspect-[16/10] w-full overflow-hidden">
          <img
            className="absolute inset-0 w-full h-full object-cover"
            src="https://trucknroll.com/uploads/uploads/_header/2320/SHOT01_251111_Truck_n_Roll_0090_shot01_v1.webp"
            width={1400}
            height={870}
            alt="Truck'N Roll logistics truck on the road"
            loading="lazy"
          />
        </div>

        {/* Description text */}
        <div className="flex justify-between flex-wrap gap-x-8 gap-y-5">
          <p className="text-sm md:text-base leading-relaxed text-white/80 max-w-[77ch]">
            Truck&apos;N Roll&reg; is a logistics company built for the fast,
            demanding world of live entertainment. For over three decades,
            we&apos;ve been trusted to move the gear behind the biggest tours
            across North America.
          </p>
        </div>
      </div>

      {/* Right column - Navigation + Title */}
      <div className="flex flex-col gap-8 lg:gap-12">
        {/* Navigation */}
        <nav className="flex">
          <ul className="flex gap-6">
            <li>
              <a
                href="/"
                className="text-sm md:text-base text-white border-b border-white pb-1 hover:text-white/80 transition-colors"
              >
                Services
              </a>
            </li>
            <li>
              <a
                href="/culture"
                className="text-sm md:text-base text-white/60 hover:text-white transition-colors"
              >
                Culture
              </a>
            </li>
            <li>
              <button
                className="text-sm md:text-base text-white/60 hover:text-white transition-colors"
                aria-label="Open contact modal"
              >
                Contact
              </button>
            </li>
          </ul>
        </nav>

        {/* Heading */}
        <h1
          className="text-[clamp(3rem,8vw,8rem)] font-bold uppercase leading-[0.9] tracking-tight"
          id="page-heading"
        >
          <span className="block">FULL</span>
          <span className="block">TOURS,</span>
          <span className="inline-flex items-center gap-4 flex-wrap">
            <span>NO</span>
            {/* Inline title image */}
            <span
              className="inline-block relative w-[120px] md:w-[180px] h-[60px] md:h-[90px] overflow-hidden rounded-sm align-middle"
              aria-hidden="true"
            >
              <img
                className="absolute inset-0 w-full h-full object-cover"
                src="https://trucknroll.com/uploads/uploads/_titleImage/2318/SHOT06_251111_Truck_n_Roll_0869_shot03_v1-2.webp"
                width={470}
                height={250}
                alt=""
                loading="lazy"
              />
            </span>
          </span>
          <span className="block">EXCUSES.</span>
        </h1>
      </div>
    </section>
  );
}
