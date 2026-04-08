// WimpDecafCoffeeCoNavbar
// Source: https://www.wimpdecaf.com/
// Category: navbars
// Auto-extracted from production site

export function WimpDecafCoffeeCoNavbar() {
  return (
  <header className="hdr">
    <div className="hdr__inner inner">
      <a className="logo" href="/">
      </a>
      <nav className="hdr-nav">
        <ul className="hdr-nav__list">
          <li>
            <button className="nav-link text-bold icon-flex" id="shop-nav-trigger" aria-expanded="false" aria-controls="shop-nav-desktop" aria-haspopup="true">
              Decaf Menu
              <svg width="16" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M5.00042 3.78028L8.30028 0.480469L9.24308 1.42328L5.00042 5.66595L0.757812 1.42328L1.70062 0.480469L5.00042 3.78028Z" fill="currentColor">
                </path>
              </svg>
            </button>
          </li>
          <li>
            <a className="nav-link" href="/blogs/wimp">The Blog</a>
          </li>
          <li>
            <a className="nav-link" href="/#whydecaf">Why Decaf</a>
          </li>
          <li>
            <a className="nav-link" href="/pages/faq">FAQs</a>
          </li>
        </ul>
      </nav>
      <div className="hdr__right">
        <a className="account-icon nav__icon" href="/account" aria-label="View account">
          {/* SVG icon - 2479 bytes */}
        </a>
        <div className="nav-border">
        </div>
        <a className="cart-icon nav__icon" href="/cart" aria-label="View cart">
          {/* SVG icon - 2408 bytes */}
          <span className="cart-icon__count">
          </span>
        </a>
        <div className="nav-border">
        </div>
        <button className="nav-toggle nav__icon" aria-label="Open Navigation" aria-expanded="false">
          <div className="burger-line">
          </div>
          <div className="burger-line">
          </div>
          <div className="burger-line">
          </div>
        </button>
      </div>
    </div>
  </header>
  )
}
