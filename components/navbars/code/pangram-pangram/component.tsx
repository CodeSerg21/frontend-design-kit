// PangramPangramNavbar
// Source: https://pangrampangram.com/
// Category: navbars
// Auto-extracted from production site

export function PangramPangramNavbar() {
  return (
  <header className="header" x-data="headerNav" x-intersect:leave.margin.200px="onLeave" x-intersect:enter.margin.200px="onEnter">
    <div className="header--top header__inner u-wrapper">
      <h1 className="header__heading h6">
        <a className="header__heading-link link focus-inset " href="/">
          <span className="header__heading-text header__heading-text--desktop">Pangram Pangram Foundry</span>
          <span className="header__heading-text header__heading-text--mobile">Pangram Pangram</span>
        </a>
      </h1>
      <nav className="header__primary-nav">
        <ul className="header__nav" role="list">
          <li className="header__nav_item  u-delay-1">
            <a className="header__nav_link link" href="/collections/fonts">
              <span>All fonts</span>
            </a>
          </li>
          <li className="header__nav_item  u-delay-2">
            <a className="header__nav_link link" href="/products/fsp">
              <span>Font starter pack</span>
            </a>
          </li>
          <li className="header__nav_item  u-delay-3">
            <a className="header__nav_link link" href="/blogs/font-in-use">
              <span>Font in use</span>
            </a>
          </li>
          <li className="header__nav_item  u-delay-4">
            <a className="header__nav_link link" href="/blogs/journal">
              <span>Academy</span>
            </a>
          </li>
          <li className="header__nav_item  u-delay-5">
            <a className="header__nav_link link" href="/pages/contact-us">
              <span>Support</span>
            </a>
          </li>
        </ul>
      </nav>
      <nav className="header__secondary-nav">
        <ul className="header__nav" role="list">
          <li className="header__nav_item header__nav_item--search  u-delay-6">
            <a className="header__nav_link link" href="/search">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="8.5" cy="5.5" r="5" stroke="currentColor">
                </circle>
                <line x1="5.33448" y1="8.87165" x2="0.334483" y2="13.3716" stroke="currentColor">
                </line>
              </svg>
            </a>
          </li>
          <li className="header__nav_item header__nav_item--cart  u-delay-7">
            <a className="header__nav_link link" href="/cart">
              <svg width="14" height="17" viewBox="0 0 14 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="0.5" y="4.5" width="13" height="12" rx="1.5" stroke="currentColor">
                </rect>
                <path d="M10 4.5C10 3.57174 9.68393 2.6815 9.12132 2.02513C8.55871 1.36875 7.79565 1 7 1C6.20435 1 5.44129 1.36875 4.87868 2.02513C4.31607 2.6815 4 3.57174 4 4.5L7 4.5H10Z" stroke="currentColor">
                </path>
              </svg>
            </a>
          </li>
          <li className="header__nav_item  u-delay-8">
            <span className="u-ib">
              <button className="header__nav_burger link" x-bind="burgerButton">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1" stroke="currentColor">
                </svg>
              </button>
            </span>
          </li>
        </ul>
      </nav>
    </div>
    <div className="header--sticky is-fixed" x-cloak x-show="isSticky" x-transition:enter="--transition-enter" x-transition:enter-start="--transition-from" x-transition:enter-end="--transition-to" x-transition:leave="--transition-leave" x-transition:leave-start="--transition-to" x-transition:leave-end="--transition-from">
      <div className="header__inner u-wrapper ">
        <div className="header__heading header__heading--desktop h6">
          <a className="header__heading-link link focus-inset" href="/">
            <span className="header__heading-text header__heading-text--desktop">Pangram Pangram Foundry</span>
            <span className="header__heading-text header__heading-text--mobile">Pangram Pangram</span>
          </a>
        </div>
        <nav className="header__primary-nav">
          <ul className="header__nav" role="list">
            <li className="header__nav_item">
              <a className="header__nav_link link" href="/collections/fonts">
                <span>All fonts</span>
              </a>
            </li>
            <li className="header__nav_item">
              <a className="header__nav_link link" href="/products/fsp">
                <span>Font starter pack</span>
              </a>
            </li>
            <li className="header__nav_item">
              <a className="header__nav_link link" href="/blogs/font-in-use">
                <span>Font in use</span>
              </a>
            </li>
            <li className="header__nav_item">
              <a className="header__nav_link link" href="/blogs/journal">
                <span>Academy</span>
              </a>
            </li>
            <li className="header__nav_item">
              <a className="header__nav_link link" href="/pages/contact-us">
                <span>Support</span>
              </a>
            </li>
          </ul>
        </nav>
        <nav className="header__secondary-nav">
          <ul className="header__nav" role="list">
            <li className="header__nav_item header__nav_item--search">
              <a className="header__nav_link link" href="/search">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                </svg>
              </a>
            </li>
            <li className="header__nav_item header__nav_item--cart">
              <a className="header__nav_link link" href="/cart">
                <svg width="14" height="17" viewBox="0 0 14 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                </svg>
              </a>
            </li>
            <li className="header__nav_item">
              <span className="u-ib">
                <button className="header__nav_burger" x-bind="burgerButton">
                </button>
              </span>
            </li>
          </ul>
        </nav>
      </div>
    </div>
    <nav className="nav" x-cloak x-show="isOpened">
      <div className="nav__backdrop" x-bind="backdrop" x-cloak x-show="isOpened" x-transition.opacity>
      </div>
      <div className="nav__container" x-cloak x-show="isOpened" x-transition:enter="--transition-enter" x-transition:enter-start="--transition-from" x-transition:enter-end="--transition-to" x-transition:leave="--transition-leave" x-transition:leave-start="--transition-to" x-transition:leave-end="--transition-from">
        <div className="u-wrapper">
          <div className="nav__box">
            <div className="nav__close">
              <button className="button" x-bind="closeButton">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                </svg>
              </button>
            </div>
            <div className="nav__box-container p-grid p-grid--4col">
              <div className="nav__title">
                <p className="h2">
                </p>
              </div>
              <div className="nav__section nav__section--main">
                <ul className="nav__menu" role="list">
                </ul>
              </div>
              <div className="nav__section nav__section--sub1">
                <p className="nav__subtitle">
                </p>
                <p className="nav__subtitle">Support</p>
                <ul className="nav__menu" role="list">
                </ul>
                <p className="nav__subtitle">More PP®F</p>
                <ul className="nav__menu" role="list">
                </ul>
              </div>
              <div className="nav__section nav__section--sub2">
                <p className="nav__subtitle">
                </p>
                <p className="nav__subtitle">
                </p>
                <ul className="nav__menu" role="list">
                </ul>
                <p className="nav__subtitle">Follow us</p>
                <ul className="nav__menu" role="list">
                </ul>
              </div>
            </div>
            <div className="nav__box-footer p-cluster">
              <div className="nav__box-footer-logos">
                <div className="nav__box-logo-payment">
                </div>
                <div className="nav__box-logo-payment">
                </div>
                <div className="nav__box-logo-payment">
                </div>
                <div className="nav__box-logo-payment">
                </div>
              </div>
              <p className="nav__copyright">Copyright © 2018 – 2026. All rights reserved.</p>
            </div>
          </div>
        </div>
      </div>
    </nav>
  </header>
  )
}
