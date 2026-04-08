// PlantsToTheRescueNavbar
// Source: https://plantstotherescue.co/
// Category: navbars
// Auto-extracted from production site

export function PlantsToTheRescueNavbar() {
  return (
  <header-component className="header__wrapper">
    <header className="theme__header" role="banner">
      <div className="section-padding">
        <div className="header__mobile">
          <div className="header__mobile__left">
            <div className="header__mobile__button">
              <button className="header__mobile__hamburger caps" aria-label="Show menu" aria-haspopup="true" aria-expanded="false" aria-controls="header-menu">
                <svg className="icon icon-menu" aria-hidden="true" focusable="false" role="presentation" viewBox="0 0 24 24">
                </svg>
              </button>
            </div>
            <div className="header__mobile__button caps">
              <header-search-popdown>
                <details>
                </details>
              </header-search-popdown>
            </div>
          </div>
          <div className="header__logo header__logo--image">
            <a className="header__logo__link" href="/">
              <figure className="logo__img logo__img--color image-wrapper lazy-image is-loading" style={{"-AspectRatio":"6.7695852534562215"}}>
                <img className=" is-loading " src="//plantstotherescue.co/cdn/shop/files/Pttr_Logo_Brown.png?crop=center&height=75&v=1704311424&width=510" alt="Plants to the Rescue" width="510" height="75" loading="eager" srcset="//plantstotherescue.co/cdn/shop/files/Pttr_Logo_Brown.png?v=1704311424&width=255 255w, //plantstotherescue.co/cdn/shop/files/Pttr_Logo_Brown.png?v=1704311424&width=383 383w, //plantstotherescue.co/cdn/shop/files/Pttr_Logo_Brown.png?v=1704311424&width=510 510w, //plantstotherescue.co/cdn/shop/files/Pttr_Logo_Brown.png?v=1704311424&width=145 145w, //plantstotherescue.co/cdn/shop/files/Pttr_Logo_Brown.png?v=1704311424&width=218 218w, //plantstotherescue.co/cdn/shop/files/Pttr_Logo_Brown.png?v=1704311424&width=290 290w" sizes="(min-width: 750px) 255px, (min-width: 290px) 145px, calc((100vw - 64px) * 0.5)" fetchpriority="high" />
              </figure>
            </a>
          </div>
          <div className="header__mobile__right caps">
            <div className="header__mobile__button desktop">
              <form className="popout-header" method="post" action="/localization" id="localization-form-sections--25610819010940__header" accept-charset="UTF-8" enctype="multipart/form-data">
                <input type="hidden" name="form_type" value="localization" />
                <input type="hidden" name="utf8" value="✓" />
                <input type="hidden" name="_method" value="put" />
                <input type="hidden" name="return_to" value="/" />
                <div className="popout-header__holder">
                </div>
              </form>
            </div>
            <div className="header__mobile__button">
              <a className="navlink" href="/account">
                <svg className="icon icon-profile-circled" aria-hidden="true" focusable="false" role="presentation" viewBox="0 0 24 24">
                </svg>
                <span className="visually-hidden">Account</span>
              </a>
            </div>
            <div className="header__mobile__button">
              <a className="navlink navlink--cart navlink--cart--circle" href="/cart">
                <div className="navlink__cart__content">
                </div>
              </a>
            </div>
          </div>
        </div>
        <div className="header__desktop">
          <div className="header__desktop__upper header__desktop__upper--reverse">
            <div className="header__desktop__bar__l">
              <div className="header__logo header__logo--image">
                <a className="header__logo__link" href="/">
                </a>
              </div>
            </div>
            <div className="header__desktop__bar__c">
              <nav className="header__menu caps" style={{"-Highlight":"#d02e2e"}}>
                <hover-disclosure className="menu__item  grandparent kids-2 images-1  " aria-haspopup="true" aria-expanded="false" aria-controls="dropdown-b10e6b852756cf7cbbc1be4b0a179efd" role="button">
                </hover-disclosure>
                <hover-disclosure className="menu__item  grandparent kids-1 images-1  " aria-haspopup="true" aria-expanded="false" aria-controls="dropdown-1302cec0bf32036c5acf2ee5786a6208" role="button">
                </hover-disclosure>
                <div className="menu__item  child">
                </div>
                <div className="hover__bar">
                </div>
                <div className="hover__bg">
                </div>
              </nav>
            </div>
            <div className="header__desktop__bar__r">
              <div className="header__desktop__buttons header__desktop__buttons--icons caps">
                <div className="header__desktop__button">
                </div>
                <div className="header__desktop__button">
                </div>
                <div className="header__desktop__button">
                </div>
                <div className="header__desktop__button">
                </div>
                <div className="header__desktop__button">
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  </header-component>
  )
}
