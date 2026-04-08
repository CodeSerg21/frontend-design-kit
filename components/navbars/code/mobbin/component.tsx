// MobbinNavbar
// Source: https://mobbin.com/browse/web
// Category: navbars
// Auto-extracted from production site

export function MobbinNavbar() {
  return (
  <nav className="hidden min-720:flex h-60 w-[584px] rounded-full bg-glass-background-unique-marketing-menu backdrop-blur-xl dark:bg-glass-background-primary absolute left-1/2 top-24 z-10 -translate-x-1/2 items-center gap-x-24 px-24 py-8">
    <div className="flex grow items-center">
      <a className="focus-visible:ring-4 focus-visible:ring-[hsl(var(--blue-60)/50%)]" style={{"WebkitTouchCallout":"none"}} href="/">
        {/* SVG icon - 2351 bytes */}
      </a>
    </div>
    <span>
      <a className="w-fit transition-opacity ease-out hover:opacity-80 focus-visible:ring-4 focus-visible:ring-[hsl(var(--blue-60)/50%)] text-body-bold text-text-primary" href="/pricing">Pricing</a>
    </span>
    <span>
      <a className="w-fit transition-opacity ease-out hover:opacity-80 focus-visible:ring-4 focus-visible:ring-[hsl(var(--blue-60)/50%)] text-body-bold text-text-primary" href="/awards">Awards</a>
    </span>
    <span>
      <a className="w-fit transition-opacity ease-out hover:opacity-80 focus-visible:ring-4 focus-visible:ring-[hsl(var(--blue-60)/50%)] text-body-bold text-text-primary" href="/login">Log in</a>
    </span>
    <span className="-me-12 min-w-fit" style={{"opacity":"1","transform":"none"}}>
      <a className="relative rounded-full flex items-center justify-center h-44 text-body-bold px-16 bg-background-inverse text-text-inverse hover:bg-background-inverse-hover active:bg-background-inverse-hover focus-visible:ring-4 focus-visible:ring-[hsl(var(--blue-60)/50%)] cursor-pointer transition-colors ease-out" href="/signup">
        <span className="flex items-center justify-center gap-x-8">
          <span className="truncate">Join for free</span>
        </span>
      </a>
    </span>
  </nav>
  )
}
