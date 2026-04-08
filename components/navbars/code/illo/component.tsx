// IlloNavbar
// Source: https://illo.tv/
// Category: navbars
// Auto-extracted from production site

export function IlloNavbar() {
  return (
  <header className="page-header">
    <a className="page-header__logo js-enter-reveal exact-active-link active-link" href="/" aria-current="page">
      <div className="logo page-header__logo__renderer">
        <div className="js-overlap-item" id="logo-animated">
        </div>
      </div>
    </a>
    <div className="page-header__nav">
      <div className="page-header__nav__menus">
        <nav className="nav-menu nav-menu--primary">
          <ul>
            <li className="nav-menu__item nav-menu__item--studio js-overlap-item">
              <a style={{"color":"#000"}} href="/studio">Studio</a>
            </li>
            <li className="nav-menu__item nav-menu__item--contact js-overlap-item">
              <a style={{"color":"#000"}} href="/contact">Contact</a>
            </li>
            <li className="nav-menu__item nav-menu__item--more js-overlap-item">
              <button className="toggle-menu-button" style={{"color":"#000"}} id="menu-btn">
                <span>more</span>
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </div>
    <div className="menu-panel" style={{"backgroundColor":"#92481D","color":"#EFB4FA"}}>
      <div className="menu-panel__links">
        <ul>
          <li>
            <a href="/special-projects">Special Projects</a>
          </li>
          <li>
            <a href="https://algo.tv/" target="_blank" rel="noopener">Algo - Video Automation</a>
          </li>
          <li>
            <a href="https://tarotobot.illo.tv/" target="_blank" rel="noopener">Tarot-o-bot</a>
          </li>
          <li>
            <a href="/found">Pick a Random Project</a>
          </li>
        </ul>
      </div>
      <div className="menu-panel__social">
        <ul>
          <li>
            <a href="https://illo.tv/newsletter" target="_blank" rel="noopener">Newsletter</a>
          </li>
          <li>
            <a href="https://instagram.com/illotv" target="_blank" rel="noopener">Instagram</a>
          </li>
          <li>
            <a href="https://vimeo.com/illo" target="_blank" rel="noopener">Vimeo</a>
          </li>
          <li>
            <a href="https://behance.net/illotv" target="_blank" rel="noopener">Behance</a>
          </li>
          <li>
            <a href="https://dribbble.com//illotv" target="_blank" rel="noopener">Dribbble</a>
          </li>
          <li>
            <a href="https://www.linkedin.com/company/3518805" target="_blank" rel="noopener">Linkedin</a>
          </li>
          <li>
            <a href="https://twitter.com/illotv" target="_blank" rel="noopener">Twitter X</a>
          </li>
        </ul>
      </div>
      <div className="menu-panel__contacts" style={{"color":"#56301a"}}>
        <p>
          <a href="/cdn-cgi/l/email-protection#c9a1aca5a5a689a0a5a5a6e7bdbf">
            <span className="__cf_email__">[email protected]</span>
          </a>
          —
          <a className="menu-panel__contacts__phone" href="tel:+39 011 405 5748">+39 011 405 5748</a>
        </p>
      </div>
    </div>
  </header>
  )
}
