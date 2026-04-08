// LetudeNavbar
// Source: https://letude.group/
// Category: navbars
// Auto-extracted from production site

export function LetudeNavbar() {
  return (
  <header className="header svelte-12apd5l">
    <nav className="menu grid svelte-12apd5l" style={{"-LinksAmount":"3"}}>
      <a className="logo theme-primary svelte-12apd5l" href="/" aria-label="L'Étude logo">
        <svg className="logo-outline" width="40" height="35.56" viewBox="0 0 216 192" fill="none">
          <path className="logo-top" d="M48 12h156v83.9c0 6.67-5.43 12.06-12.1 12l-29.9-.25c-48 0-48 24.35-96 24.35H12" stroke="currentcolor" stroke-miterlimit="10" strokeWidth="24">
          </path>
          <path className="logo-bottom" d="M204 59.65h-54C102 59.65 102 84 54 84H24c-6.63 0-12 5.37-12 12v84h156" stroke="currentcolor" stroke-miterlimit="10" strokeWidth="24">
          </path>
        </svg>
      </a>
      <a className="navlink navlink-work theme-primary icon-link svelte-sjqsw3" style={{"-Index":"1"}} href="/work">
        <span className="label vertical label-boxed svelte-sjqsw3">
          W
          <span className="rest svelte-sjqsw3">
            <span className="svelte-sjqsw3">ork</span>
          </span>
        </span>
        <span className="icon svelte-sjqsw3">
          <svg className="svelte-sjqsw3" width="24" height="24">
            <use href="#globe">
            </use>
          </svg>
        </span>
      </a>
      <a className="navlink navlink-info theme-primary svelte-sjqsw3" style={{"-Index":"2"}} href="/info">
        <span className="label svelte-sjqsw3">Info</span>
      </a>
      <a className="navlink navlink-contact theme-primary icon-link svelte-sjqsw3" style={{"-Index":"3"}} href="/contact">
        <span className="label vertical label-rounded svelte-sjqsw3">
          C
          <span className="rest svelte-sjqsw3">
            <span className="svelte-sjqsw3">ontact</span>
          </span>
        </span>
        <span className="icon svelte-sjqsw3">
          <svg className="svelte-sjqsw3" width="24" height="24">
            <use href="#at">
            </use>
          </svg>
        </span>
      </a>
    </nav>
  </header>
  )
}
