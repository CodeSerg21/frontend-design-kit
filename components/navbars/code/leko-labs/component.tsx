// LekoLabsNavbar
// Source: https://www.lekolabs.com/
// Category: navbars
// Auto-extracted from production site

export function LekoLabsNavbar() {
  return (
  <header className="Header">
    <a className="MainLogo nuxt-link-exact-active nuxt-link-active" href="/" aria-current="page">
      <div className="MainLogo-inline">
        <svg width="77" height="41">
          <use xlink:href="/sprite.svg#logo-inline">
          </use>
        </svg>
      </div>
      <svg className="MainLogo-L" width="17" height="24">
        <use xlink:href="/sprite.svg#logo">
        </use>
      </svg>
    </a>
    <div className="PlusMenu">
      <svg className="PlusMenu-icon" width="20" height="20">
        <use xlink:href="/sprite.svg#plus">
        </use>
      </svg>
    </div>
  </header>
  )
}
