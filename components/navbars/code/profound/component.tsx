// ProfoundNavbar
// Source: https://www.tryprofound.com/
// Category: navbars
// Auto-extracted from production site

export function ProfoundNavbar() {
  return (
  <header className="flex w-full items-center">
    <div className="relative flex flex-1 items-center gap-6">
      <div className="relative">
        <a className="block h-6 w-[110px] p-1" aria-label="Profound logo - Go to homepage" href="/">
          <svg className="h-full w-full text-bg-light" role="img">
            <use href="/spritesheet.svg#profound-logotype" xlink:href="/spritesheet.svg#profound-logotype">
            </use>
          </svg>
        </a>
      </div>
    </div>
    <div className="hidden lg:block after:pointer-events-none">
      <div className="relative h-full">
        <span className="-top-0 -z-[1] pointer-events-none invisible absolute h-full select-none rounded-[40px] bg-[#212121]" style={{"width":"80px","left":"-8px"}} aria-hidden="true">
        </span>
        <ul className="flex items-center">
          <li>
            <button className="paragraph-small-desktop flex h-8 items-center gap-[5px] px-3 font-medium text-text-gray transition-colors duration-300 ease-out [&[data-state='open']>svg]:rotate-180" aria-expanded="false" type="button">
              Platform
              <svg className="h-4 w-4 transition-transform duration-300 ease-out" aria-hidden="true" fill="none" height="16" role="presentation" width="16" xmlns="http://www.w3.org/2000/svg">
                <path clipRule="evenodd" d="M4.22 6.22a.75.75 0 0 1 1.06 0L8 8.94l2.72-2.72a.75.75 0 1 1 1.06 1.06l-3.25 3.25a.75.75 0 0 1-1.06 0L4.22 7.28a.75.75 0 0 1 0-1.06Z" fill="#4B4B4B" fillRule="evenodd">
                </path>
              </svg>
            </button>
          </li>
          <li>
            <button className="paragraph-small-desktop flex h-8 items-center gap-[5px] px-3 font-medium text-text-gray transition-colors duration-300 ease-out [&[data-state='open']>svg]:rotate-180" aria-expanded="false" type="button">
              Resources
              <svg className="h-4 w-4 transition-transform duration-300 ease-out" aria-hidden="true" fill="none" height="16" role="presentation" width="16" xmlns="http://www.w3.org/2000/svg">
                <path clipRule="evenodd" d="M4.22 6.22a.75.75 0 0 1 1.06 0L8 8.94l2.72-2.72a.75.75 0 1 1 1.06 1.06l-3.25 3.25a.75.75 0 0 1-1.06 0L4.22 7.28a.75.75 0 0 1 0-1.06Z" fill="#4B4B4B" fillRule="evenodd">
                </path>
              </svg>
            </button>
          </li>
          <li>
            <button className="paragraph-small-desktop flex h-8 items-center gap-[5px] px-3 font-medium text-text-gray transition-colors duration-300 ease-out [&[data-state='open']>svg]:rotate-180" aria-expanded="false" type="button">
              Solutions
              <svg className="h-4 w-4 transition-transform duration-300 ease-out" aria-hidden="true" fill="none" height="16" role="presentation" width="16" xmlns="http://www.w3.org/2000/svg">
                <path clipRule="evenodd" d="M4.22 6.22a.75.75 0 0 1 1.06 0L8 8.94l2.72-2.72a.75.75 0 1 1 1.06 1.06l-3.25 3.25a.75.75 0 0 1-1.06 0L4.22 7.28a.75.75 0 0 1 0-1.06Z" fill="#4B4B4B" fillRule="evenodd">
                </path>
              </svg>
            </button>
          </li>
          <li>
            <a className="paragraph-small-desktop flex h-8 items-center px-3 font-medium text-text-gray transition-colors duration-300 ease-out hover:text-white" tabIndex="0" href="/enterprise">Enterprise</a>
          </li>
          <li>
            <a className="paragraph-small-desktop flex h-8 items-center px-3 font-medium text-text-gray transition-colors duration-300 ease-out hover:text-white" tabIndex="0" href="/pricing">Pricing</a>
          </li>
          <li>
            <a className="paragraph-small-desktop flex h-8 items-center px-3 font-medium text-text-gray transition-colors duration-300 ease-out hover:text-white" tabIndex="0" href="/careers">Careers</a>
          </li>
        </ul>
      </div>
    </div>
    <div className="flex flex-1 items-center justify-end gap-2">
      <template id="B:1">
      </template>
      <div className="pointer-events-none invisible flex items-center opacity-0 lg:w-auto lg:flex-row lg:gap-2" aria-hidden="true">
        <div className="h-8 w-16 rounded-lg">
        </div>
        <div className="h-8 rounded-lg px-3 py-[6px] text-[14px]">
          <span className="text-transparent">Get a Demo</span>
        </div>
      </div>
      <button className="flex h-8 w-8 items-center justify-center text-white lg:hidden" aria-label="Open menu" type="button">
        <svg fill="currentColor" height="16" viewBox="0 0 16 16" width="16" xmlns="http://www.w3.org/2000/svg">
          <rect className="origin-center transition-transform duration-200 ease-snap-breno translate-y-[-3.5px]" height="1" rx="0.5" width="14" x="1" y="7.5">
          </rect>
          <rect className="origin-center transition-transform duration-200 ease-snap-breno translate-y-[3.5px]" height="1" rx="0.5" width="14" x="1" y="7.5">
          </rect>
        </svg>
      </button>
    </div>
  </header>
  )
}
