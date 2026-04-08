// NicolasBussiereNavbar
// Source: https://www.nicolasbussiere.com/
// Category: navbars
// Auto-extracted from production site

export function NicolasBussiereNavbar() {
  return (
  <header className="header  ">
    <div className="header__container">
      <div className="container container--full">
        <div className="header__inner">
          <div className="header__left">
            <button className="header__toggle reset-element f-ui-05 underline-hover" aria-haspopup="dialog" type="button">
              <span className="header__toggle-icon">
                <span className="header__toggle-line">
                </span>
                <span className="header__toggle-line">
                </span>
              </span>
              <span className="header__toggle-text">Menu</span>
            </button>
          </div>
          <div className="header__logo f-title-05">
            <a href="/">
              <span className="sr-only">Homepage</span>
              {/* SVG icon - 7386 bytes */}
            </a>
          </div>
          <div className="header__right">
            <a className="header__right-contact f-ui-05 underline-hover" href="/contact">Contact</a>
            <button className="header__right-search-close reset-element f-ui-05 underline-hover" type="button" inert>
              <span className="header__right-search-close-text">Close</span>
              <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path fillRule="evenodd" clipRule="evenodd" d="M4.4 3L3 4.4L10.6 12L3 19.6L4.4 21L12 13.4L19.6 21L21 19.6L13.4 12L21 4.4L19.6 3L12 10.6L4.4 3Z">
                </path>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
    <aside className="menu" inert role="dialog">
      <div className="menu__container">
        <nav className="menu__nav">
          <div className="container container--full">
            <div className="menu__nav-container">
              <div className="menu__nav-left">
                <ul className="menu__nav-list">
                </ul>
              </div>
              <div className="menu__nav-right">
              </div>
            </div>
          </div>
        </nav>
        <div className="menu__footer">
          <div className="container container--full">
            <div className="menu__footer-container">
              <ul className="menu__footer-list">
                <li className="menu__footer-item">
                </li>
                <li className="menu__footer-item">
                </li>
                <li className="menu__footer-item">
                </li>
              </ul>
              <div className="menu__footer-right">
                <ul className="menu__footer-list menu__footer-list--secondary">
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </aside>
    <aside className="search" inert role="dialog">
      <div className="search__container">
        <div className="search__top">
          <div className="search__top-row">
            <div className="container">
              <form className="search__form" action=".">
                <label className="sr-only" htmlFor="search">Enter your search (eg: work, note, publication...)</label>
                <input className="reset-element search__input f-intro-01" id="search" type="search" placeholder="Search..." autocomplete="off" name="search" />
              </form>
            </div>
          </div>
          <div className="search__filters">
            <ul className="search__filters-list">
              <li className="search__filters-item">
                <input className="sr-only search__filters-radio" id="search-type-all" type="radio" name="search-type" checked />
                <label className="search__filters-label f-ui-05" htmlFor="search-type-all">
                  All
                </label>
              </li>
              <li className="search__filters-item">
                <input className="sr-only search__filters-radio" id="search-type-work" type="radio" name="search-type" />
                <label className="search__filters-label f-ui-05" htmlFor="search-type-work">
                  Work
                </label>
              </li>
              <li className="search__filters-item">
                <input className="sr-only search__filters-radio" id="search-type-note" type="radio" name="search-type" />
                <label className="search__filters-label f-ui-05" htmlFor="search-type-note">
                  Notes
                </label>
              </li>
              <li className="search__filters-item">
                <input className="sr-only search__filters-radio" id="search-type-award" type="radio" name="search-type" />
                <label className="search__filters-label f-ui-05" htmlFor="search-type-award">
                  Distinctions & Awards
                </label>
              </li>
              <li className="search__filters-item">
                <input className="sr-only search__filters-radio" id="search-type-publication" type="radio" name="search-type" />
                <label className="search__filters-label f-ui-05" htmlFor="search-type-publication">
                  Publications
                </label>
              </li>
            </ul>
          </div>
        </div>
        <output className="search__results">
        </output>
      </div>
    </aside>
  </header>
  )
}
