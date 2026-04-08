// BurnerNavbar
// Source: https://burner.pro/
// Category: navbars
// Auto-extracted from production site

export function BurnerNavbar() {
  return (
  <header className="header">
    <div className="width">
      <div className="header__box">
        <ul className="header__nav">
          <li>
            <a href="/bitcoin">Bitcoin</a>
          </li>
          <li>
            <a href="/eth">Ethereum</a>
          </li>
          <li>
            <a href="/terminal">Terminal</a>
          </li>
          <li>
            <a href="/partnerships">Custom</a>
          </li>
        </ul>
        <button className="header__burger">
          <span className="header__burger-bar">
          </span>
          <span className="header__burger-bar">
          </span>
          <span className="header__burger-bar">
          </span>
        </button>
        <a className="header__logo" href="/">
          {/* SVG icon - 2392 bytes */}
        </a>
        <button className="header__cart">
          <span className="header__cart-text">Bag</span>
          <span className="header__cart-count">0</span>
        </button>
        <div className="header__bag">
          <div className="header__bag-inner">
            <h2 className="header__bag-empty">Your bag is empty</h2>
            <a className="button button--white button--rounded button--serif button--full-width button--semi-large header__shop" href="/#cards">Start Shopping</a>
          </div>
        </div>
      </div>
    </div>
  </header>
  )
}
