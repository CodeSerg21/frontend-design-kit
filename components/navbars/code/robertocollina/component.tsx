// RobertocollinaNavbar
// Source: https://www.robertocollina.com/
// Category: navbars
// Auto-extracted from production site

export function RobertocollinaNavbar() {
  return (
  <header className="shopify-section shopify-section-group-header-group header-section" id="shopify-section-sections--28411801633155__header">
    <header-component className="header" id="header-component" sticky="always">
      <h1 className="visually-hidden">Roberto Collina</h1>
      <div className="header__row header__row--top" ref="headerRowTop">
        <div className="header__columns">
          <div className="header__column header__column--left">
            <header-menu className="header-menu" style={{"-SubmenuAnimationSpeed":"200ms"}} ref="headerMenu">
              <div className="header-menu__inner">
                <nav header-menu>
                </nav>
              </div>
            </header-menu>
          </div>
          <div className="header__column header__column--center">
            <div className="header-logo" aria-label="Go to Home">
              <div className="custom-logo-svg">
                {/* SVG icon - 15559 bytes */}
              </div>
            </div>
          </div>
          <div className="header__column header__column--right">
            <search-button className="search-action desktop:hidden">
              <button className="button button-unstyled search-modal__button header-actions__action" on:click="#search-modal/showDialog" aria-label="Search" aria-haspopup="dialog">
                <span className="header-actions__action-icon mobile:hidden">Search</span>
                <span className="svg-wrapper header-actions__action-icon desktop:hidden" aria-hidden="true">
                </span>
              </button>
            </search-button>
            <search-button className="search-action mobile:hidden">
              <button className="button button-unstyled search-modal__button header-actions__action" on:click="#search-modal/showDialog" aria-label="Search" aria-haspopup="dialog">
                <span className="header-actions__action-icon mobile:hidden">Search</span>
                <span className="svg-wrapper header-actions__action-icon desktop:hidden" aria-hidden="true">
                </span>
              </button>
            </search-button>
            <div className="shopify-block" id="shopify-block-AQW9mRThpRzJhV2lER__custom-header-actions">
              <header-actions>
                <anchored-popover-component className="account-popover mobile:hidden">
                </anchored-popover-component>
                <dialog-component className="account-drawer">
                </dialog-component>
                <div className="header-actions__action action__wishlist mobile:hidden" aria-label="Wishlist">
                </div>
                <cart-drawer-component className="cart-drawer" auto-open>
                </cart-drawer-component>
              </header-actions>
            </div>
            <div className="header__drawer desktop:hidden" ref="headerDrawerContainer">
              <header-drawer className="header-drawer header__drawer--mobile">
                <details className="menu-drawer-container" id="Details-menu-drawer-container" ref="details" scroll-lock>
                </details>
              </header-drawer>
            </div>
          </div>
        </div>
      </div>
    </header-component>
  </header>
  )
}
