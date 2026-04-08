// TrucknrollFooter
// Source: https://trucknroll.com/
// Category: footers
// Converted to React + Tailwind from production site

function ArrowRightIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  );
}

function ArrowExternalIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 17L17 7M7 7h10v10" />
    </svg>
  );
}

export function TrucknrollFooter() {
  return (
    <footer className="bg-[#0a0a0a] text-white pt-16 md:pt-24">
      {/* Marquee rails */}
      <div className="flex flex-col gap-2 mb-16 md:mb-24 overflow-hidden">
        {/* Rail 1 */}
        <div className="flex items-center gap-6 whitespace-nowrap [animation:marquee_20s_linear_infinite]">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="flex items-center gap-6 shrink-0">
              <span className="text-[clamp(3rem,8vw,8rem)] font-bold uppercase leading-none pb-[0.05em]">
                It&apos;s a
              </span>
              <svg
                className="w-10 h-10 md:w-12 md:h-12 shrink-0"
                viewBox="0 0 48 48"
                fill="none"
                aria-hidden="true"
              >
                <circle cx="24" cy="24" r="22" stroke="currentColor" strokeWidth="2" />
                <text x="24" y="28" textAnchor="middle" fill="currentColor" fontSize="14" fontWeight="bold">TNR</text>
              </svg>
              <span className="text-[clamp(3rem,8vw,8rem)] font-bold uppercase leading-none pb-[0.05em]">
                Tour
              </span>
              <span className="flex flex-col items-center uppercase text-xs md:text-base shrink-0">
                <span>Truck&apos;N Roll&reg;</span>
                <span>Entertainment</span>
                <span>Logistic.</span>
              </span>
            </div>
          ))}
        </div>

        {/* Rail 2 (reverse direction) */}
        <div className="flex items-center gap-6 whitespace-nowrap [animation:marquee-reverse_20s_linear_infinite]">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="flex items-center gap-6 shrink-0">
              <span className="text-[clamp(3rem,8vw,8rem)] font-bold uppercase leading-none pb-[0.05em]">
                It&apos;s a
              </span>
              <svg
                className="w-10 h-10 md:w-12 md:h-12 shrink-0"
                viewBox="0 0 48 48"
                fill="none"
                aria-hidden="true"
              >
                <circle cx="24" cy="24" r="22" stroke="currentColor" strokeWidth="2" />
                <text x="24" y="28" textAnchor="middle" fill="currentColor" fontSize="14" fontWeight="bold">TNR</text>
              </svg>
              <span className="text-[clamp(3rem,8vw,8rem)] font-bold uppercase leading-none pb-[0.05em]">
                Tour
              </span>
              <span className="flex flex-col items-center uppercase text-xs md:text-base shrink-0">
                <span>Truck&apos;N Roll&reg;</span>
                <span>Entertainment</span>
                <span>Logistic.</span>
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Inner content */}
      <div className="px-6 md:px-10 lg:px-16">
        {/* Locations */}
        <ul className="flex flex-col md:flex-row gap-8 md:gap-16 mb-12 md:mb-16">
          <li>
            <address className="not-italic">
              <p className="text-base md:text-lg font-normal mb-2">Montreal</p>
              <a
                href="https://www.google.com/maps/search/?api=1&query=2195%20Boul.%20Hymus%2C%0ADorval%2C%20QC%0AH9P%201J8"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm md:text-base text-white/60 hover:text-white transition-opacity block mb-1"
                aria-label="2195 Boul. Hymus, Dorval, QC H9P 1J8 - Open in Google Maps"
              >
                2195 Boul. Hymus,<br />
                Dorval, QC<br />
                H9P 1J8
              </a>
              <a
                href="tel:514-421-0045"
                className="text-sm md:text-base text-white/60 hover:text-white transition-opacity"
              >
                514-421-0045
              </a>
            </address>
          </li>
          <li>
            <address className="not-italic">
              <p className="text-base md:text-lg font-normal mb-2">Nashville</p>
              <a
                href="https://www.google.com/maps/search/?api=1&query=1554%20JP%20Hennessy%0ALa%20Vergne%2C%20TN%2037086"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm md:text-base text-white/60 hover:text-white transition-opacity block mb-1"
                aria-label="1554 JP Hennessy, La Vergne, TN 37086 - Open in Google Maps"
              >
                1554 JP Hennessy<br />
                La Vergne, TN<br />
                37086
              </a>
              <a
                href="tel:514-421-0045"
                className="text-sm md:text-base text-white/60 hover:text-white transition-opacity"
              >
                514-421-0045
              </a>
            </address>
          </li>
        </ul>

        {/* Main columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 mb-12 md:mb-16">
          {/* Move column */}
          <div>
            <div className="mb-6">
              <p className="text-base md:text-lg font-normal">Move.</p>
              <p className="text-base md:text-lg text-white/60 max-w-[60ch] text-balance">
                Get your gear moving.{"\n"}Safe and on point.
              </p>
            </div>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 border border-white/30 rounded-full px-5 py-2.5 text-sm text-white hover:bg-white hover:text-black transition-colors"
            >
              <span>Start your logistics request</span>
              <ArrowRightIcon className="w-4 h-4" />
            </a>
          </div>

          {/* Join column */}
          <div>
            <div className="mb-6">
              <p className="text-base md:text-lg font-normal">Join.</p>
              <p className="text-base md:text-lg text-white/60 max-w-[60ch] text-balance">
                Work behind the scenes{"\n"}of the biggest shows.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <a
                href="https://workforcenow.adp.com/mascsr/default/mdf/recruitment/recruitment.html?cid=528c0a4c-befb-4cc1-ad03-02b6f7fdfc26&ccId=9200632849869_2&type=JS&lang=en_CA"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-white/30 rounded-full px-5 py-2.5 text-sm text-white hover:bg-white hover:text-black transition-colors"
              >
                <span>Join the crew</span>
                <ArrowExternalIcon className="w-4 h-4" />
              </a>
              <a
                href="https://recruiting.paylocity.com/recruiting/jobs/All/71b9e3b5-22ae-4a7c-b497-fc496cf8cdfe/High-Road-Incorporated"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-white/30 rounded-full px-5 py-2.5 text-sm text-white hover:bg-white hover:text-black transition-colors"
              >
                <span>USA openings</span>
                <ArrowExternalIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Social column */}
          <div>
            <div className="mb-6">
              <p className="text-base md:text-lg font-normal">Social.</p>
              <p className="text-base md:text-lg text-white/60 max-w-[60ch] text-balance">
                Follow the action.{"\n"}Live from the road.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <a
                href="https://www.facebook.com/TruckNRollTrucks/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="inline-flex items-center border border-white/30 rounded-full px-5 py-2.5 text-sm text-white hover:bg-white hover:text-black transition-colors"
              >
                Fb
              </a>
              <a
                href="https://www.instagram.com/trucknrolltrucks/?hl=en"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="inline-flex items-center border border-white/30 rounded-full px-5 py-2.5 text-sm text-white hover:bg-white hover:text-black transition-colors"
              >
                In
              </a>
              <a
                href="https://ca.linkedin.com/company/truck-n-roll-inc"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex items-center border border-white/30 rounded-full px-5 py-2.5 text-sm text-white hover:bg-white hover:text-black transition-colors"
              >
                Li
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-t border-white/10 pt-6 pb-8">
          <div />
          <a
            href="/privacy-policy"
            className="text-xs md:text-sm text-white/60 hover:text-white underline-offset-4 hover:underline transition-colors"
          >
            Privacy Policy
          </a>
          <div className="flex gap-4">
            <button className="text-xs md:text-sm text-white/60 hover:text-white underline-offset-4 hover:underline transition-colors">
              Cookies Preferences
            </button>
            <a
              href="https://locomotive.ca"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs md:text-sm text-white/60 hover:text-white underline-offset-4 hover:underline transition-colors"
              aria-label="Website by Locomotive (opens in new tab)"
            >
              Website by Locomotive
            </a>
          </div>
        </div>
      </div>

      {/* Required keyframes - add to your global CSS or tailwind config */}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @keyframes marquee-reverse {
          from { transform: translateX(-50%); }
          to { transform: translateX(0); }
        }
      `}} />
    </footer>
  );
}
