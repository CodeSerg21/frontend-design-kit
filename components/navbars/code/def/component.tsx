// DefNavbar
// Source: https://www.defprojetos.com/
// Category: navbars
// Auto-extracted from production site

export function DefNavbar() {
  return (
  <header id="header">
    <div className="container-fluid">
      <div className="row">
        <div className="col-lg-2 col-tablet-3 col-3 column-logo">
          <a className="logo" href="https://www.defprojetos.com" aria-label="DEF Urbanismo + Arquitetura">
            <span className="hide">DEF Urbanismo + Arquitetura</span>
            <div className="container-logo">
              <lottie-player src="https://www.defprojetos.com/images/def-logo.json" speed="1" loop renderer="svg">
              </lottie-player>
              <lottie-player className="logo-white" src="https://www.defprojetos.com/images/def-logo-white.json" speed="1" loop renderer="svg">
              </lottie-player>
            </div>
          </a>
        </div>
        <div className="col-lg-2 offset-lg-6 col-tablet-5 col-6 column-slogan">
          <div className="slogan-img">
            {/* SVG icon - 5526 bytes */}
          </div>
        </div>
        <div className="col-lg-2 col-tablet-4 col-3 column-bt">
          <button href="javascript:void(0)" id="bt-menu" aria-label="Menu">
            <span className="close-text">fechar</span>
            <span className="menu-text">menu</span>
          </button>
          <nav className="menu">
            <div className="menu--wrapper">
              <div className="container-lottie">
                <lottie-player src="https://www.defprojetos.com/images/loader-loop.json" loop>
                </lottie-player>
              </div>
              <ul className="menu--list fs--header">
                <li>
                </li>
                <li>
                </li>
                <li>
                </li>
              </ul>
              <div className="social-list container-fluid">
                <div className="row">
                </div>
              </div>
            </div>
          </nav>
        </div>
      </div>
    </div>
  </header>
  )
}
