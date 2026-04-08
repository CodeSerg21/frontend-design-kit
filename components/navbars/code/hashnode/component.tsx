// HashnodeNavbar
// Source: https://hashnode.com/
// Category: navbars
// Auto-extracted from production site

export function HashnodeNavbar() {
  return (
  <header className="sticky top-0 z-30 flex items-center justify-between px-3 py-2 border-b border-border bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/70 md:hidden">
    <div className="flex items-center gap-2">
      <button className="inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50 size-8" aria-label="Open menu">
        <i className="fa-regular fa-bars text-sm" aria-hidden="true">
        </i>
      </button>
      <a className="flex items-center" href="/">
        {/* SVG icon - 3745 bytes */}
      </a>
    </div>
    <div className="flex items-center gap-1">
      <button className="inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50 size-8" aria-label="Search">
        <i className="fa-regular fa-magnifying-glass text-sm" aria-hidden="true">
        </i>
      </button>
    </div>
  </header>
  )
}
