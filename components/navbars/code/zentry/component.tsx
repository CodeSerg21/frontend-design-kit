// ZentryNavbar
// Source: https://zentry.com/
// Category: navbars
// Auto-extracted from production site

export function ZentryNavbar() {
  return (
  <header className="nav">
    <div className="nav__bg">
    </div>
    <nav className="nav__inner">
      <h1>
        <a className="router-link-active router-link-exact-active" aria-current="page" href="/">
          <svg className="nav__icon" aria-hidden="true">
            <use href="#icon-arrow-icon">
            </use>
          </svg>
          <span className="rui-sr-only">Zentry Home</span>
        </a>
      </h1>
      <button className="btnMain textCaptionBtn small nav__btn">
        <span className="btnMain__text">
          <span>
            Products
          </span>
          <span className="rollover">
            Products
          </span>
        </span>
        <div className="btnMain__icon">
          <span>
            <svg aria-hidden="true">
              <use href="#icon-arrowdown-narrow">
              </use>
            </svg>
          </span>
          <span className="btnMain__iconRollover">
            <svg aria-hidden="true">
              <use href="#icon-arrowdown-narrow">
              </use>
            </svg>
          </span>
        </div>
        <div className="btnMain__shape">
          <svg className="btnMain__shapeIcon" strokeWidth="1">
            <path className="btnMain__shapePath">
            </path>
          </svg>
        </div>
      </button>
    </nav>
  </header>
  )
}
