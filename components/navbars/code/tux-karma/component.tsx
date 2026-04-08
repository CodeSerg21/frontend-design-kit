// TuxKarmaNavbar
// Source: https://tuxkarma.co/en/
// Category: navbars
// Auto-extracted from production site

export function TuxKarmaNavbar() {
  return (
  <header>
    <nav className="wrap flex innerHead flexSB">
      <div className="inner-nav f flex">
        <div className="flex menu2">
          <div className="innerK">
            <a className="btn btn2 toK flex flexCE toKDesk" aria-label="Back to homepage" href="https://tuxkarma.co/en">
              <img alt src="https://tuxkarma.co/wp-content/themes/karma/img/k2.svg" />
            </a>
          </div>
          <button className="btn btn2 flex flexCE toMenu" aria-label="Open menu">
            <img alt src="https://tuxkarma.co/wp-content/themes/karma/img/burger.svg" />
          </button>
        </div>
        <div className="droite flex">
          <div className="noise a inset closeMob">
          </div>
          <a className="btn btn2 toK toK2 flex flexCE toKMob" aria-label="Back to homepage" href="https://tuxkarma.co/en">
            <img alt src="https://tuxkarma.co/wp-content/themes/karma/img/k2.svg" />
          </a>
          <div className="innerUl">
            <ul className="nav flex">
              <li className="r">
                <a className="btn  btnPasPuce toActivePro" href="https://tuxkarma.co/en">Projects</a>
              </li>
              <li className="r toSousMenu">
                <button className="btn btnPuce">The foundation</button>
                <ul className="a sous-menu">
                </ul>
              </li>
              <li className="r toSousMenu">
                <button className="btn ble btnPuce">Participate</button>
                <ul className="a sous-menu sous-menu2">
                </ul>
              </li>
            </ul>
          </div>
          <ul className="poly">
            <li className="lang-item lang-item-2 lang-item-fr lang-item-first">
              <a lang="fr-CA" hreflang="fr-CA" href="https://tuxkarma.co/">fr</a>
            </li>
            <li className="lang-item lang-item-4 lang-item-en current-lang">
              <a lang="en-US" hreflang="en-US" href="https://tuxkarma.co/en/">en</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="navMob">
        <div className="flex">
          <a className="btn btn2 toK flex flexCE" aria-label="Back to homepage" href="https://tuxkarma.co/en">
            <img alt src="https://tuxkarma.co/wp-content/themes/karma/img/k2.svg" />
          </a>
          <button className="btn btn2 flex flexCE toMenuMob" aria-label="Open mobile menu">
            <img className="r" alt src="https://tuxkarma.co/wp-content/themes/karma/img/burger.svg" />
            <img className="a" alt src="https://tuxkarma.co/wp-content/themes/karma/img/close.svg" />
          </button>
        </div>
      </div>
    </nav>
  </header>
  )
}
