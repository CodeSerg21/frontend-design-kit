// TrucknrollNavbar
// Source: https://trucknroll.com/
// Category: navbars
// Converted to React + Tailwind from production site

export function TrucknrollNavbar() {
  return (
    <header className="flex items-start justify-between w-full px-6 md:px-10 lg:px-16 pt-6 md:pt-8 pb-16 md:pb-24 bg-[#0a0a0a] text-white">
      {/* Left column - Brand name stacked */}
      <div className="flex-shrink-0">
        <a
          href="/"
          className="flex flex-col text-[11px] md:text-[13px] uppercase tracking-[0.05em] leading-tight font-normal text-white/80 hover:text-white transition-colors"
        >
          <span>Truck&apos;N Roll&reg;</span>
          <span>Entertainment</span>
          <span>Logistic.</span>
        </a>
      </div>

      {/* Right column - Logo + Language */}
      <div className="flex items-center gap-4">
        <a
          href="/"
          aria-label="Homepage"
          className="text-white hover:text-white/80 transition-colors"
        >
          <svg
            className="w-10 h-10 md:w-12 md:h-12"
            viewBox="0 0 48 48"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <circle
              cx="24"
              cy="24"
              r="22"
              stroke="currentColor"
              strokeWidth="2"
            />
            <text
              x="24"
              y="28"
              textAnchor="middle"
              fill="currentColor"
              fontSize="14"
              fontWeight="bold"
            >
              TNR
            </text>
          </svg>
        </a>

        <nav aria-label="Language switcher">
          <ul className="flex">
            <li>
              <a
                href="/fr/"
                lang="fr"
                hrefLang="fr"
                className="text-sm text-white/60 hover:text-white transition-colors"
              >
                Fr
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
