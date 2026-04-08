// StengerBikeNavbar
// Source: https://stenger-bike.de
// Category: navbars
// Auto-extracted from production site

export function StengerBikeNavbar() {
  return (
  <header className="header-main">
    <div className="container">
      <div className="row align-items-center header-row">
        <div className="col-12 col-lg-auto header-logo-col">
          <div className="header-logo-main">
            <a className="header-logo-main-link" href="/" title="Zur Startseite gehen">
              <picture className="header-logo-picture">
                <img className="img-fluid header-logo-main-img" src="https://stenger-bike.de/media/94/fc/16/1762804845/stenger-logo.svg?ts=1771599060" alt="Zur Startseite gehen" />
              </picture>
            </a>
          </div>
        </div>
        <div className="col-12 order-1 col-sm-auto order-sm-2 header-actions-col">
          <div className="row g-0">
            <div className="d-block d-lg-none col">
              <div className="menu-button">
                <button className="btn nav-main-toggle-btn header-actions-btn" type="button" aria-label="Menü" title="Navigation">
                </button>
              </div>
            </div>
            <div className="col-auto twt-search-col">
              <div className="search-toggle">
                <button className="btn header-actions-btn search-toggle-btn js-search-toggle-btn collapsed" type="button" aria-expanded="false" aria-controls="searchCollapse" aria-label="Suchen">
                </button>
              </div>
            </div>
            <div className="col-auto">
              <div className="header-wishlist">
                <a className="btn header-wishlist-btn header-actions-btn" href="/wishlist" title="Merkzettel" aria-label="Merkzettel">
                </a>
              </div>
            </div>
            <div className="col-auto">
              <div className="account-menu">
                <div className="dropdown">
                </div>
              </div>
            </div>
            <div className="col-auto">
              <div className="header-cart">
                <a className="btn header-cart-btn header-actions-btn" href="/checkout/cart" title="Warenkorb" aria-label="Warenkorb">
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </header>
  )
}
