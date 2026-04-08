// ChampionHero
// Source: https://www.champion.com/
// Category: heroes
// Auto-extracted from production site
// Note: Champion hero is minimal - just a backdrop wrapper with no visible content text

export function ChampionHero() {
  return (
    <section className="relative w-full min-h-[60vh] md:min-h-[80vh] bg-black">
      {/* Hero image would be set via Shopify - placeholder shown */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
      <div className="relative z-10 flex items-center justify-center h-full min-h-[60vh] md:min-h-[80vh]">
        {/* Content wrapper - Champion uses dynamic Shopify blocks here */}
      </div>
    </section>
  );
}
