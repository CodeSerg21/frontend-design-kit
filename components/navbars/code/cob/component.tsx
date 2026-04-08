// CobNavbar
// Source: https://cobfoods.com/
// Category: navbars
// Auto-extracted from production site

export function CobNavbar() {
  return (
  <header className="site-header position-fixed z-8000 t-0 l-0 w-100 vh-100 pointer-events-none overflow-hidden" id="site-header">
    <div className="site-header__wrap d-flex align-items-center justify-content-between align-items-start w-100">
      <button className="site-header__menuBtn position-relative ff-heading fz-14 fz-lg-40 tt-uppercase bg-color-yellow color-burgundy pointer-events-all overflow-hidden" type="button" aria-label="Menu" aria-controls="site-nav" aria-expanded="false">
        <span className="site-header__menuBtn__bg position-absolute t-0 l-0 w-100 h-100 color-green">
          {/* SVG icon - 2450 bytes */}
        </span>
        <span className="site-header__menuBtn__letterWrap w-100 h-100 d-flex align-items-center justify-content-center --closed">
          <span className="site-header__menuBtn__letter">M</span>
          <span className="site-header__menuBtn__letter">E</span>
          <span className="site-header__menuBtn__letter">N</span>
          <span className="site-header__menuBtn__letter">U</span>
        </span>
        <span className="site-header__menuBtn__letterWrap position-absolute t-0 l-0 w-100 h-100 d-flex align-items-center justify-content-center --opened">
          <span className="site-header__menuBtn__letter">C</span>
          <span className="site-header__menuBtn__letter">L</span>
          <span className="site-header__menuBtn__letter">O</span>
          <span className="site-header__menuBtn__letter">S</span>
          <span className="site-header__menuBtn__letter">E</span>
        </span>
      </button>
      <a className="btn site-header__shopBtn pointer-events-all fz-12 fz-lg-24 ml-auto mr-10 mr-lg-20 --sharing --sharing-inverted" href="/collections/all" aria-label="Shop<br/>now">
        <span className="btn__bg" aria-hidden="true">
          {/* SVG icon - 2469 bytes */}
        </span>
        <span className="btn__label" aria-hidden="true">
          Shop
          <br />
          now
        </span>
      </a>
      <button className="site-header__cartBtn position-relative ff-heading pointer-events-all" type="button" aria-label="Cart" aria-controls="site-cart" aria-expanded="false">
        <span className="site-header__cartLabel position-relative d-block fz-14 fz-lg-24 tt-uppercase color-yellow bg-color-burgundy overflow-hidden" aria-hidden="true">
          <span className="site-header__cartLabel__letterWrap w-100 h-100 d-flex align-items-center justify-content-center --closed">
            <span className="site-header__cartLabel__letter">C</span>
            <span className="site-header__cartLabel__letter">A</span>
            <span className="site-header__cartLabel__letter">R</span>
            <span className="site-header__cartLabel__letter">T</span>
          </span>
          <span className="site-header__cartLabel__letterWrap position-absolute t-0 l-0 w-100 h-100 d-flex align-items-center justify-content-center --opened color-pink">
            <span className="site-header__cartLabel__letter">C</span>
            <span className="site-header__cartLabel__letter">L</span>
            <span className="site-header__cartLabel__letter">O</span>
            <span className="site-header__cartLabel__letter">S</span>
            <span className="site-header__cartLabel__letter">E</span>
          </span>
        </span>
        <span className="site-header__cartCountWrap d-block position-absolute t-0 r-0">
          <span className="site-header__cartCount position-relative fz-12 fz-lg-base color-burgundy d-flex align-items-center justify-content-center --empty" aria-hidden="true">
            <span>
            </span>
          </span>
        </span>
      </button>
    </div>
  </header>
  )
}
