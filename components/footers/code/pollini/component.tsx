// PolliniFooter
// Source: https://www.pollini.com/
// Category: footers
// Style: 5-column luxury fashion footer, minimal typography, Italian text
// Tailwind-native — copy-paste ready

const footerColumns = [
  {
    title: "SHOP ONLINE",
    links: [
      { label: "Servizio Clienti", href: "/info-shop/customer-care" },
      { label: "Info di spedizione", href: "/info-shop/info-di-spedizione" },
      { label: "Reso e Recesso", href: "/info-shop/reso-e-recesso" },
      { label: "Metodi di pagamento", href: "/info-shop/metodi-di-pagamento" },
      { label: "FAQ", href: "/info-shop/faq" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Storia e produzione", href: "/company/storia-e-produzione" },
      { label: "Contatti corporate", href: "/company/contatti-corporate" },
      { label: "Store Locator", href: "/store-locator" },
      { label: "Careers", href: "/company/careers" },
      { label: "Collaborazioni", href: "/company/collaborazioni" },
    ],
  },
  {
    title: "SOCIAL",
    links: [
      { label: "Instagram", href: "https://www.instagram.com/pollini/", external: true },
      { label: "Facebook", href: "https://www.facebook.com/POLLINI-99405239404/", external: true },
      { label: "YouTube", href: "https://www.youtube.com/channel/UCqL2yX76m5hIMvpde27C6jg", external: true },
      { label: "Pinterest", href: "https://www.pinterest.it/polliniofficial/", external: true },
      { label: "TikTok", href: "https://www.tiktok.com/@pollini_official", external: true },
    ],
  },
  {
    title: "POLICY",
    links: [
      { label: "Privacy policy", href: "/company/privacy-policy" },
      { label: "Privacy policy retail", href: "/company/privacy-policy-retail" },
      { label: "Cookie policy", href: "/company/cookie-policy" },
      { label: "Codice etico", href: "/company/codice-etico" },
      { label: "Politica di accessibilita", href: "/company/accesibility-policy" },
    ],
  },
]

export function PolliniFooter() {
  return (
    <footer className="bg-white pt-12 pb-6 text-black">
      {/* Link columns */}
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4 lg:grid-cols-5">
          {footerColumns.map((col) => (
            <div key={col.title}>
              <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider">
                {col.title}
              </h3>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="text-xs text-neutral-600 hover:text-black transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Mobile-only legal column */}
          <div className="md:hidden">
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider">
              Area legale
            </h3>
            <ul className="space-y-2">
              <li>
                <a href="/info-shop/area-legale/condizioni-di-vendita" className="text-xs text-neutral-600 hover:text-black transition-colors">
                  Condizioni generali di vendita
                </a>
              </li>
              <li>
                <a href="/info-shop/area-legale/info-per-il-consumatore" className="text-xs text-neutral-600 hover:text-black transition-colors">
                  Info per il consumatore
                </a>
              </li>
              <li>
                <a href="/info-shop/area-legale/condizioni-generali" className="text-xs text-neutral-600 hover:text-black transition-colors">
                  Condizioni generali d&apos;uso
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 flex flex-col items-center gap-2 border-t border-neutral-200 pt-6 text-center text-[11px] text-neutral-400 sm:flex-row sm:justify-center sm:gap-3">
          <p>Pollini Retail S.p.A. &copy; 2026</p>
          <span className="hidden sm:inline text-neutral-300">|</span>
          <a
            href="https://madeinevolve.com"
            target="_blank"
            rel="noopener noreferrer"
            className="uppercase tracking-wider hover:text-black transition-colors"
          >
            MADE IN EVOLVE
          </a>
        </div>
      </div>
    </footer>
  )
}
