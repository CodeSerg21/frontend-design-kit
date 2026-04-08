// LettaNavbar
// Source: https://www.letta.com
// Category: navbars
// Auto-extracted from production site

export function LettaNavbar() {
  return (
  <header className="topbar">
    <div className="container nav-row">
      <div className="nav-left">
        <a className="wordmark" href="https://www.letta.com/" aria-label="Letta">
          {/* SVG icon - 2379 bytes */}
        </a>
        <nav className="nav-links" aria-label="Primary">
          <a href="https://www.letta.com/about-us">Company</a>
          <a href="https://www.letta.com/research">Research</a>
          <a href="https://www.letta.com/blog">Blog</a>
          <a href="https://www.letta.com/pricing">Pricing</a>
          <a href="https://docs.letta.com/letta-code">Docs</a>
        </nav>
      </div>
      <div className="nav-right">
      </div>
      <div className="nav-end">
        <a className="pill-btn dark nav-try-cta" href="#" id="tryLettaCodeBtn">Try Letta Code</a>
        <a className="pill-btn" href="https://app.letta.com">Log in</a>
        <button className="nav-hamburger" id="navHamburger" aria-label="Open menu">
          <span className="material-symbols-outlined">menu</span>
        </button>
        <button className="theme-toggle" id="themeToggle" aria-label="Toggle color mode" hidden>
          <span className="material-symbols-outlined theme-icon-dark">dark_mode</span>
          <span className="material-symbols-outlined theme-icon-light">light_mode</span>
        </button>
      </div>
    </div>
  </header>
  )
}
