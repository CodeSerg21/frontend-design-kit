// NewLayerCapitalNavbar
// Source: https://nlc.obys.agency/
// Category: navbars
// Auto-extracted from production site

export function NewLayerCapitalNavbar() {
  return (
  <header className="fixed flex left-0 justify-end right-0 top-0 h-24 md:h-50 z-[16] text-white header">
    <div className="h-full text-md flex justify-end">
      <span className="w-[24rem] laptop:w-[32rem] px-10 py-6 leading-none items-end !hidden md:!flex group cursor-pointer bg-orange justify-between btn btn--contacts">
        <span className="link font-medium">Contact Us</span>
        <span className="btn__icon">
          <svg className="svgi " aria-labelledby="symbol-arrow-right-desc-1j" role="group">
            <desc id="symbol-arrow-right-desc-1j">arrow-right icon</desc>
            <use xlink:href="#svg-arrow-right">
            </use>
          </svg>
          <svg className="svgi " aria-labelledby="symbol-arrow-right-desc-1k" role="group">
            <desc id="symbol-arrow-right-desc-1k">arrow-right icon</desc>
            <use xlink:href="#svg-arrow-right">
            </use>
          </svg>
        </span>
      </span>
      <div className="h-full bg-orange px-5 md:px-10 laptop:px-20 py-5 md:py-12 flex items-center justify-center md:items-end md:justify-end w-50 md:w-[13.4rem] relative cursor-pointer group">
        <span className="h-full w-1 bg-orange-dark hidden md:block origin-bottom absolute left-0 top-0 header-line header-line--v">
        </span>
        <span className="menu-indicator">
          <svg className="svgi " aria-labelledby="symbol-close-desc-1l" role="group">
            <desc id="symbol-close-desc-1l">close icon</desc>
            <use xlink:href="#svg-close">
            </use>
          </svg>
        </span>
      </div>
    </div>
  </header>
  )
}
