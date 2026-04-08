// SuperheroesNavbar
// Source: https://hellosuperheroes.com/
// Category: navbars
// Auto-extracted from production site

export function SuperheroesNavbar() {
  return (
  <header className="has-ticker" id="site_header">
    <div className="site_header_wrapper">
      <a className="logo" href="/">
        <img style={{"color":"transparent"}} alt="Logo" width="500" height="66" decoding="async" src="/assets/images/SuperheroesLogo.svg" />
      </a>
      <a className="mobile_menu_toggle" href="#">
        <img style={{"color":"transparent"}} alt="Hamburger toggle" loading="lazy" width="63" height="34" decoding="async" src="/assets/icons/hamburger.svg" />
      </a>
      <div className="navigation">
        <a href="/about">About</a>
        <a href="/work">Work</a>
        <a href="/news">News</a>
        <a href="/culture">Culture</a>
        <a href="https://theboringstore.shop/" target="_blank">Boring</a>
        <a href="/contact">Contact</a>
        <div className="boring_switch">
          <span>
            Bore
            <br />
            Me
          </span>
          <a className="toggle_boring" href="#">
            <span>
            </span>
          </a>
        </div>
      </div>
    </div>
  </header>
  )
}
