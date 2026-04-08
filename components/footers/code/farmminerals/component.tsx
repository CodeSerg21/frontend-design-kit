// FarmmineralsFooter
// Source: https://www.farmminerals.com/promo
// Category: footers
// Style: Dark olive green, CTA section with parallax bg, 3-column link groups
// Colors: #636f3d (olive), #404f1d (dark green), #f4ede6 (beige)

function FooterLinkGroup({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div className="flex flex-col gap-3">
      <div className="text-sm uppercase tracking-wider text-[#636f3d]/60">{title}</div>
      <div className="flex flex-col gap-2">
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="group inline-flex items-center text-sm uppercase tracking-wider text-[#636f3d] hover:opacity-70 transition-opacity"
          >
            {link.label}
          </a>
        ))}
      </div>
    </div>
  )
}

export function FarmmineralsFooter() {
  return (
    <section className="relative">
      {/* CTA Section with parallax background */}
      <div className="relative z-[2] min-h-screen flex items-center justify-center sticky top-0 overflow-hidden">
        <img
          src="https://cdn.prod.website-files.com/68b5b8542c5c0a63b1d91b3b/69271f09c85e1d1bee5d34ce_bg%20new%20croptab.avif"
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-black/40" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 md:px-[1.88em] text-center">
          <h2 className="text-[2em] md:text-[3em] lg:text-[4em] font-medium leading-[1.1] text-white mb-8">
            You don&apos;t get many chances to be early
          </h2>
          <h2 className="text-[1.5em] md:text-[2em] lg:text-[2.5em] font-medium leading-[1.1] text-white mb-6">
            To lead, not follow
          </h2>
          <p className="text-sm uppercase tracking-wider text-white max-w-lg mx-auto mb-10 leading-relaxed">
            To shape what farming becomes — not just adapt to it.
            <br /><br />
            CropTab&trade; is already in the hands of progressive growers rewriting the rules.
            If you&apos;re ready, we&apos;ll make room for you.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/20 bg-white/[0.07] backdrop-blur-[12px] text-sm uppercase tracking-wider text-[#636f3d] hover:bg-white/15 transition-colors">
              <span className="w-1.5 h-1.5 rounded-full bg-[#636f3d]" />
              Request a sample
              <span className="w-1.5 h-1.5 rounded-full bg-[#636f3d]" />
            </button>
            <a
              href="/contact-us"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#f4ede6]/30 text-sm uppercase tracking-wider text-[#f4ede6] hover:bg-white/10 transition-colors"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#f4ede6]" />
              Talk to our team
              <span className="w-1.5 h-1.5 rounded-full bg-[#f4ede6]" />
            </a>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="relative z-10 bg-[#f4ede6] py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-[1.88em]">
          <div className="flex flex-col md:flex-row justify-between gap-10 md:gap-16 mb-16">
            <div className="flex flex-wrap gap-8 md:gap-16">
              <FooterLinkGroup
                title="Products"
                links={[
                  { label: "Macronutrient Fertilizers", href: "/products/croptab" },
                  { label: "Micronutrient Fertilizers", href: "/products/nutripeak" },
                  { label: "Feed Additives", href: "/products/elevate-feed" },
                ]}
              />
              <FooterLinkGroup
                title="Science"
                links={[
                  { label: "CropTab\u2122 NPK", href: "/science/croptab" },
                  { label: "Nutripeak\u2122 Micros", href: "/science/nutripeak" },
                  { label: "ElevateFeed\u2122", href: "/science/elevate-feed" },
                  { label: "Food Safety", href: "/science/food-safety" },
                ]}
              />
              <FooterLinkGroup
                title="About"
                links={[
                  { label: "Approach", href: "/approach" },
                  { label: "Sustainability", href: "/sustainability" },
                  { label: "Contact", href: "/contact-us" },
                ]}
              />
            </div>

            <div className="flex flex-col gap-5 md:text-right">
              <p className="text-sm uppercase tracking-wider text-[#636f3d]">
                If you have any questions<br />feel free to contact us:
              </p>
              <a
                href="mailto:HELLO@FARMMINERALS.COM"
                className="text-xl font-medium text-[#636f3d] hover:opacity-70 transition-opacity"
              >
                HELLO@FARMMINERALS.COM
              </a>
              <a
                href="https://www.linkedin.com/company/farm-minerals/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm uppercase tracking-wider text-[#636f3d] hover:opacity-70 transition-opacity"
              >
                LinkedIn
              </a>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-[#636f3d]/20">
            <div className="text-sm uppercase tracking-wider text-[#636f3d]">
              &copy; 2026. FARM MINERALS INC.
            </div>
            <div className="flex items-center gap-4">
              <a href="/terms-of-use" className="text-sm uppercase tracking-wider text-[#636f3d] hover:opacity-70 transition-opacity">
                Terms of use
              </a>
              <a href="https://adelt.io/" target="_blank" rel="noopener noreferrer" className="text-sm uppercase tracking-wider text-[#636f3d] hover:opacity-70 transition-opacity">
                Website by Adelt
              </a>
            </div>
          </div>
        </div>
      </footer>
    </section>
  )
}
