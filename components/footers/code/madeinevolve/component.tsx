// MadeinevolveFooter
// Source: https://madeinevolve.com/
// Category: footers

const pressLinks = [
  {
    label: "Forbes",
    href: "https://forbes.it/2024/05/07/creativita-digitale-e-integrazione-tecnologica-unalleanza-strategica-definisce-il-futuro-digitale-di-engine",
  },
  {
    label: "Pambianco News",
    href: "https://www.pambianconews.com/2022/04/01/evolve-lecommerce-agency-cresce-del-78-con-partnership-a-provvigione-342942/",
  },
  {
    label: "Pambianco News",
    href: "https://www.pambianconews.com/2022/06/27/pollini-scommette-sullomnichannel-con-lecommerce-agency-evolve-350045/",
  },
  {
    label: "Forbes",
    href: "https://forbes.it/2022/12/14/progetti-e-commerce-agency-settore-fashion",
  },
];

const socialLinks = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/madeinevolve",
  },
  {
    label: "Linkedin",
    href: "https://www.linkedin.com/company/madeinevolve/",
  },
];

export function MadeinevolveFooter() {
  return (
    <footer className="relative w-full bg-black text-white">
      {/* Background sequence placeholder */}
      <div className="relative min-h-screen">
        <div className="sticky top-0 flex min-h-screen flex-col items-center justify-center">
          {/* Static background frame */}
          <div className="absolute inset-0">
            <img
              src="https://offportercdn.fra1.cdn.digitaloceanspaces.com/madein/media/img/sequence/desktop/frame-001.webp"
              alt=""
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-black/60" />
          </div>

          {/* Footer content */}
          <div className="relative z-10 flex w-full max-w-[1400px] flex-col gap-16 px-6 py-20 md:px-10 lg:px-16">
            {/* Headline */}
            <div className="max-w-3xl">
              <h5 className="text-2xl font-light leading-snug tracking-tight md:text-3xl lg:text-4xl">
                Let&apos;s make an impact together.
                <br />
                <a
                  href="mailto:hello@madeinevolve.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white underline decoration-white/40 underline-offset-4 transition-colors hover:decoration-white"
                >
                  hello@madeinevolve.com
                </a>
              </h5>
            </div>

            {/* Info columns grid */}
            <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
              {/* Contact */}
              <div className="space-y-4">
                <div className="text-[11px] uppercase tracking-widest text-white/50">
                  <span className="text-white/30">(a.)</span> contact
                </div>
                <p className="text-sm leading-relaxed text-white/70">
                  hello@madeinevolve.com
                  <br />
                  Via Rosalba Carriera, 26 | 41126 Modena (Italy)
                </p>
                <div className="flex flex-col gap-1.5">
                  <a
                    href="https://eu1.hs-data-privacy.com/request/snVsCRNyWbjQ_TU5bILZBQ"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative w-fit text-sm text-white/70 transition-colors hover:text-white"
                  >
                    Privacy Data Removal
                    <span className="absolute -bottom-px left-0 h-px w-full origin-left scale-x-0 bg-white transition-transform duration-500 group-hover:scale-x-100" />
                  </a>
                  <a
                    href="/consent-page"
                    className="group relative w-fit text-sm text-white/70 transition-colors hover:text-white"
                  >
                    Cookie Declaration
                    <span className="absolute -bottom-px left-0 h-px w-full origin-left scale-x-0 bg-white transition-transform duration-500 group-hover:scale-x-100" />
                  </a>
                </div>
              </div>

              {/* Legal */}
              <div className="space-y-4">
                <div className="text-[11px] uppercase tracking-widest text-white/50">
                  <span className="text-white/30">(b.)</span> LEGAL
                </div>
                <p className="text-sm leading-relaxed text-white/70">
                  2008-2026 Made in Evolve S.r.l. P.IVA IT03497200364 // REA
                  MO392876 Capitale Sociale: 12.000 Eur
                </p>
                <div className="flex flex-col gap-1.5">
                  <a
                    href="/privacy-policy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative w-fit text-sm text-white/70 transition-colors hover:text-white"
                  >
                    Privacy Policy
                    <span className="absolute -bottom-px left-0 h-px w-full origin-left scale-x-0 bg-white transition-transform duration-500 group-hover:scale-x-100" />
                  </a>
                  <a
                    href="/gdpr-information"
                    className="group relative w-fit text-sm text-white/70 transition-colors hover:text-white"
                  >
                    Other Policies
                    <span className="absolute -bottom-px left-0 h-px w-full origin-left scale-x-0 bg-white transition-transform duration-500 group-hover:scale-x-100" />
                  </a>
                </div>
              </div>

              {/* Newsletter */}
              <div className="space-y-4">
                <div className="text-[11px] uppercase tracking-widest text-white/50">
                  <span className="text-white/30">(c.)</span> NEWSLETTER
                </div>
                <p className="text-sm leading-relaxed text-white/70">
                  Get eCommerce insights in your inbox.
                  <br />
                  No spam, just relevant stories.
                </p>
                <form className="flex gap-2">
                  <input
                    type="email"
                    name="email"
                    placeholder="enter your email"
                    required
                    maxLength={256}
                    className="flex-1 border-b border-white/20 bg-transparent px-0 py-2 text-sm text-white placeholder:text-white/30 focus:border-white focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="shrink-0 border-b border-white/20 px-4 py-2 text-xs uppercase tracking-widest text-white transition-colors hover:border-white"
                  >
                    Join Now
                  </button>
                </form>
              </div>

              {/* Press & Social */}
              <div className="space-y-4">
                <div className="text-[11px] uppercase tracking-widest text-white/50">
                  <span className="text-white/30">(d.)</span> PRESS
                </div>
                <div className="flex flex-col gap-1.5">
                  {pressLinks.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group relative w-fit text-sm text-white/70 transition-colors hover:text-white"
                    >
                      {link.label}
                      <span className="absolute -bottom-px left-0 h-px w-full origin-left scale-x-0 bg-white transition-transform duration-500 group-hover:scale-x-100" />
                    </a>
                  ))}
                </div>
                <div className="flex flex-col gap-1.5 pt-4">
                  {socialLinks.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group relative w-fit text-sm text-white/70 transition-colors hover:text-white"
                    >
                      {link.label}
                      <span className="absolute -bottom-px left-0 h-px w-full origin-left scale-x-0 bg-white transition-transform duration-500 group-hover:scale-x-100" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
