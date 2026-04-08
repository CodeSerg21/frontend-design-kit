// KalstoreNavbar
// Source: https://kal-store.com/
// Category: navbars
// Auto-extracted from production site

export function KalstoreNavbar() {
  return (
  <header className="shopify-section shopify-section-group-header-group section-header" id="shopify-section-sections--28412290466131__header">
    <head-room className="header">
      <div className="header__inner">
        <nav className="header__bar">
          <button className="burger unstyled-button m-item m-item--burger" type="button">
            <span className="visually-hidden">Toggle menu</span>
            <svg aria-hidden width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M3 7H17" stroke="#242424" strokeWidth="1.3" strokeLinecap="round">
              </path>
              <path d="M3 12.5H17" stroke="#242424" strokeWidth="1.3" strokeLinecap="round">
              </path>
            </svg>
          </button>
          <a className="header__logo m-item m-item--logo" href="https://kal-store.com">
            {/* SVG icon - 4107 bytes */}
            <span className="visually-hidden">Kalstore®</span>
          </a>
          <ul className="header__bar-menu list-unstyled" role="list">
            <li className="header__bar-menu-item m-item m-item--1">
              <a className="header-link header__bar-menu-link text-caption unstyled-link" href="/collections/all">
                Shop
                <svg width="11" height="10" viewBox="0 0 11 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                </svg>
              </a>
            </li>
            <li className="header__bar-menu-item m-item m-item--2">
              <a className="header-link header__bar-menu-link text-caption unstyled-link" href="/pages/about">About</a>
            </li>
            <li className="header__bar-menu-item m-item m-item--3">
              <a className="header-link header__bar-menu-link text-caption unstyled-link" href="/blogs/stories">Stories</a>
            </li>
          </ul>
          <div className="header__icons">
            <search-modal className="header__search">
              <details>
                <summary className="header__icon header__icon--search header__icon--summary link focus-inset modal__toggle m-item m-item--search" aria-haspopup="dialog" aria-label="Search">
                </summary>
                <div className="search-modal modal__content gradient" role="dialog" aria-modal="true" aria-label="Search">
                </div>
              </details>
            </search-modal>
          </div>
        </nav>
      </div>
    </head-room>
  </header>
  )
}
