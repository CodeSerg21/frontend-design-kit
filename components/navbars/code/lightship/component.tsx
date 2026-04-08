// LightshipNavbar
// Source: https://lightshiprv.com/
// Category: navbars
// Auto-extracted from production site

export function LightshipNavbar() {
  return (
  <header className="c-header_container">
    <div className="c-header_inner">
      <div className="c-header_bar">
        <div className="c-header_left">
          <button className="c-header_menu" type="button" aria-expanded="false">
            <span className="sr-only">Open / Close menu</span>
            <span className="c-header_menu_icon -open">
              <span className="c-header_menu_line">
              </span>
              <span className="c-header_menu_line">
              </span>
            </span>
            <span className="c-header_menu_icon -close">
              <span className="c-header_menu_line">
              </span>
              <span className="c-header_menu_line">
              </span>
              <span className="c-header_menu_line">
              </span>
            </span>
          </button>
          <ul className="c-header_nav">
            <li className="c-header_item">
              <div className="c-product-dropdown c-header_dropdown">
                <button className="c-header_link hover-parent" id="ae1DropdownToggler" type="button" aria-haspopup="true" aria-controls="ae1" aria-expanded="false">
                </button>
                <div className="c-product-dropdown_container">
                </div>
              </div>
            </li>
          </ul>
        </div>
        <div className="c-header_logo">
          <a className="c-header_logo_link" href="/">
            <span className="sr-only">Homepage</span>
            <div className="c-header_logo_lottie">
            </div>
            <span className="c-icon c-header_logo_icon">
              <svg className="svg-symbol-double" focusable="false" aria-hidden="true">
                <use xlink:href="assets/svgs/sprite.svg?=1772577720854#symbol-double">
                </use>
              </svg>
            </span>
          </a>
        </div>
        <div className="c-header_right">
          <ul className="c-header_nav">
            <li className="c-header_item max-sm:hidden">
              <a className="c-header_link hover-parent" href="technology">
                <span className="text-sm hover-underline">Technology</span>
              </a>
            </li>
            <li className="c-header_item">
              <a className="c-header_link hover-parent" href="make-it-yours">
                <span className="text-sm hover-underline">Make it Yours</span>
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="c-menu">
        <div className="c-menu_inner">
          <div className="c-menu_navigations">
            <nav className="c-menu_primary">
              <p className="c-menu_primary_title">
                <span className="text-sm">All Electric</span>
                <span className="text-sm opacity-50">
                </span>
              </p>
              <ul className="c-menu_primary_list" style={{"-ExtraDelay":"0.1s","-Stagger":"0.07s"}}>
                <li className="c-menu_primary_item" style={{"-Index":"0"}}>
                </li>
                <li className="c-menu_primary_item" style={{"-Index":"1"}}>
                </li>
              </ul>
            </nav>
            <nav className="c-menu_secondary">
              <ul className="c-menu_secondary_list" style={{"-ExtraDelay":"0.4s","-Stagger":"0.05s"}}>
                <li className="c-menu_secondary_item" style={{"-Index":"0"}}>
                </li>
                <li className="c-menu_secondary_item" style={{"-Index":"1"}}>
                </li>
                <li className="c-menu_secondary_item" style={{"-Index":"2"}}>
                </li>
                <li className="c-menu_secondary_item" style={{"-Index":"3"}}>
                </li>
                <li className="c-menu_secondary_item" style={{"-Index":"4"}}>
                </li>
                <li className="c-menu_secondary_item" style={{"-Index":"5"}}>
                </li>
              </ul>
            </nav>
          </div>
          <nav className="c-menu_cards">
            <ul className="c-menu_cards_grid" style={{"-ExtraDelay":"0.1s"}}>
              <li className="c-menu_cards_item" style={{"-Index":"0"}}>
                <div className="c-image c-menu_cards_image -cover -overlay -lazy-load">
                </div>
                <a className="c-menu_cards_link text-lg" href="https://lightshiprv.com/make-it-yours">Make it Yours</a>
                <span className="text-lg opacity-80">Build your perfect Lightship today</span>
              </li>
              <li className="c-menu_cards_item" style={{"-Index":"1"}}>
                <div className="c-image c-menu_cards_image -cover -overlay -lazy-load">
                </div>
                <a className="c-menu_cards_link text-lg" href="https://lightshiprv.com/technology">Technology</a>
                <span className="text-lg opacity-80">Discover the tech within the AE.1</span>
              </li>
              <li className="c-menu_cards_item" style={{"-Index":"2"}}>
                <div className="c-image c-menu_cards_image -cover -overlay -lazy-load">
                </div>
                <a className="c-menu_cards_link text-lg" href="https://lightshiprv.com/contact">Connect with us</a>
                <span className="text-lg opacity-80">Questions? We've got answers</span>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </div>
  </header>
  )
}
