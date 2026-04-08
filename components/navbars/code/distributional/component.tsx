// DistributionalNavbar
// Source: https://www.distributional.com/
// Category: navbars
// Auto-extracted from production site

export function DistributionalNavbar() {
  return (
  <nav className="nav-menu w-nav-menu" role="navigation">
    <div className="nav-dropdown_overlay">
    </div>
    <div className="nav-menu_container">
      <a className="nav-link w-nav-link" href="/product">Product</a>
      <link rel="prefetch" href="/product" />
      <a className="nav-link w-nav-link" href="https://docs.dbnl.com/" target="_blank">Docs</a>
      <div className="nav-dropdown w-dropdown">
        <div className="nav-link cc-dropdown-btn w-dropdown-toggle">
          <div>resources</div>
          <svg className="nav-dropdown_arrow" xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 24 24" fill="none">
            <path d="M16.293 9.29297L12 13.586L7.70697 9.29297L6.29297 10.707L12 16.414L17.707 10.707L16.293 9.29297Z" fill="currentColor">
            </path>
          </svg>
        </div>
        <nav className="nav-dropdown_content w-dropdown-list">
          <a className="nav-link cc-dropdown-link w-inline-block" href="/resources/blog">
            <div className="active-dot">
            </div>
            <div>Blog</div>
          </a>
          <link rel="prefetch" href="/resources/blog" />
          <a className="nav-link cc-dropdown-link w-inline-block" href="/resources/video">
            <div className="active-dot">
            </div>
            <div>Video</div>
          </a>
          <link rel="prefetch" href="/resources/video" />
          <a className="nav-link cc-dropdown-link w-inline-block" href="/resources/papers">
            <div className="active-dot">
            </div>
            <div>Papers</div>
          </a>
          <link rel="prefetch" href="/resources/papers" />
          <a className="nav-link cc-dropdown-link w-inline-block" href="/contact">
            <div className="active-dot">
            </div>
            <div>Contact</div>
          </a>
          <link rel="prefetch" href="/contact" />
          <span className="nav-dropdown_content-corners">
          </span>
        </nav>
      </div>
    </div>
  </nav>
  )
}
