// BetterStackNavbar
// Source: https://betterstack.com/community/guides/logging/
// Category: navbars
// Auto-extracted from production site

export function BetterStackNavbar() {
  return (
  <header className="z-40 top-0 left-0 right-0 flex justify-center helvetica bg-[#0B0C14]/80 relative before:absolute before:-z-10 before:inset-0 before:backdrop-blur-2xl" id="navbar">
    <nav className="grow flex justify-between border-b mx-5 max-w-[1110px] h-[52px] text-[13px] leading-[100%] text-[#C9D3EE] border-[#727DA1]/15">
      <div className="flex items-stretch gap-3">
        <a className="flex items-center py-3" aria-label="Go to homepage" href="/">
          <svg className="scale-[65%] -mx-6" style={{"-CurrentColor":"currentColor"}} width="154" height="21" alt="Better Stack">
            <use href="/assets/v2/better-stack-logo-f5a76de1.svg#root">
            </use>
          </svg>
        </a>
        <div className="hidden md:flex items-stretch gap-4">
          <button className="pl-3 py-3 pr-6 -mr-3 group relative flex items-center" aria-controls="platform-menu" aria-haspopup="menu">
            <div className="transition group-hover:text-white">Platform</div>
            <span className="absolute right-2 text-[#656A7B]">
              <svg className="group-hover:rotate-180 transition  w-[11px] h-[11px] inline" style={{"-CurrentColor":"currentColor"}}>
                <use href="/assets/icons/heroicons_v2/outline/chevron-down-f42404b3.svg#root">
                </use>
              </svg>
            </span>
            <div className="hidden group-hover:block absolute z-40 top-full left-0 text-left" id="platform-menu" role="menu" tabIndex="-1">
              <div className="rounded-lg border backdrop-blur-2xl flex w-[667px] min-[1100px]:w-[950px] xl:w-[1005px] bg-[#181926]/80 border-[#1F2433]/75">
                <div className="grid md:grid-cols-2 w-full min-[1100px]:grid-cols-3">
                </div>
              </div>
            </div>
          </button>
          <a className="hidden lg:flex p-3 hover:text-white transition items-center" href="https://betterstack.com/docs/">
            <span>Documentation</span>
          </a>
          <a className="hidden lg:flex p-3 hover:text-white transition items-center" href="/pricing">
            <span>Pricing</span>
          </a>
          <form className="m-0 flex items-stretch" action="https://betterstack.com/community">
            <button className="p-3 group relative flex items-center" aria-controls="community-menu" aria-haspopup="menu" type="submit">
              <div className="transition group-hover:text-white">Community</div>
              <span className="absolute -right-1 text-[#656A7B]">
                <svg className="group-hover:rotate-180 transition  w-[11px] h-[11px] inline" style={{"-CurrentColor":"currentColor"}}>
                </svg>
              </span>
              <div className="hidden group-hover:block absolute z-40 top-full left-0 text-left" id="community-menu" role="menu" tabIndex="-1">
                <div className="rounded-lg border backdrop-blur-2xl flex flex-col gap-1 w-[174px] p-[6px] bg-[#181926]/80 border-[#1F2433]/75">
                </div>
              </div>
            </button>
          </form>
          <button className="p-3 group relative flex items-center" aria-controls="company-menu" aria-haspopup="menu">
            <div className="transition group-hover:text-white">Company</div>
            <span className="absolute -right-1 text-[#656A7B]">
              <svg className="group-hover:rotate-180 transition  w-[11px] h-[11px] inline" style={{"-CurrentColor":"currentColor"}}>
                <use href="/assets/icons/heroicons_v2/outline/chevron-down-f42404b3.svg#root">
                </use>
              </svg>
            </span>
            <div className="hidden group-hover:block absolute z-40 top-full left-0 text-left" id="company-menu" role="menu" tabIndex="-1">
              <div className="rounded-lg border backdrop-blur-2xl flex flex-col gap-1 w-[190px] p-[6px] bg-[#181926]/80 border-[#1F2433]/75">
                <a className="block px-2 flex items-center gap-2 transition py-[6px] hover:bg-[#727DA1]/15 rounded-[6px] leading-[145%]" href="/careers">
                  Work at Better Stack
                </a>
                <a className="block px-2 flex items-center gap-2 transition py-[6px] hover:bg-[#727DA1]/15 rounded-[6px] leading-[145%]" href="/careers/engineering">
                  Engineering
                </a>
                <a className="block px-2 flex items-center gap-2 transition py-[6px] hover:bg-[#727DA1]/15 rounded-[6px] leading-[145%]" href="/security">
                  Security
                </a>
                <a className="block px-2 flex items-center gap-2 transition py-[6px] hover:bg-[#727DA1]/15 rounded-[6px] leading-[145%]" href="https://betterstack.com/community/blog">
                  Blog
                </a>
                <a className="block px-2 flex items-center gap-2 transition py-[6px] hover:bg-[#727DA1]/15 rounded-[6px] leading-[145%]" href="https://betterstack.com/tag/changelog">
                  Changelog
                </a>
              </div>
            </div>
          </button>
          <a className="hidden lg:flex p-3 hover:text-white transition items-center" href="/enterprise">
            <span>Enterprise</span>
          </a>
        </div>
      </div>
      <div className="flex items-center sm:gap-2 whitespace-nowrap -mr-3 md:mr-0">
        <a className="p-2 transition hover:text-white" href="/users/sign-in">Sign in</a>
        <a className="px-2 h-[27px] flex items-center rounded bg-button-gradient text-white font-medium" href="/users/sign-up">Sign up</a>
        <button className="p-2 group relative md:hidden text-neutral-300" aria-label="Open menu" id="open-menu">
          <svg className="w-5 h-5 inline" style={{"-CurrentColor":"currentColor"}}>
            <use href="/assets/icons/heroicons_v2/outline/bars-3-4a440a20.svg#root">
            </use>
          </svg>
        </button>
        <button className="hidden p-2 group relative md:hidden text-neutral-300" aria-label="Close menu" id="close-menu">
          <svg className="w-5 h-5 inline" style={{"-CurrentColor":"currentColor"}}>
            <use href="/assets/icons/heroicons_v2/outline/x-mark-1a7d1e94.svg#root">
            </use>
          </svg>
        </button>
      </div>
      <div className="hidden md:hidden p-5 fixed z-40 left-0 right-0 backdrop-blur-2xl top-[52px] bg-[#181926]/80 text-[#C9D3EE] max-h-[calc(100dvh-52px)] overflow-y-scroll" id="mobile-menu">
        <div className="js-menu-section flex flex-col gap-1">
          <button className="p-3 group relative flex items-center">
            Platform
            <span className="text-[#656A7B]">
              <svg className="ml-[6px]  w-[11px] h-[11px] inline" style={{"-CurrentColor":"currentColor"}}>
                <use href="/assets/icons/heroicons_v2/outline/chevron-right-46102eb0.svg#root">
                </use>
              </svg>
            </span>
          </button>
          <a className="p-3" href="https://betterstack.com/docs/">Documentation</a>
          <a className="p-3" href="/pricing">Pricing</a>
          <button className="p-3 group relative flex items-center">
            Community
            <span className="text-[#656A7B]">
              <svg className="ml-[6px]  w-[11px] h-[11px] inline" style={{"-CurrentColor":"currentColor"}}>
                <use href="/assets/icons/heroicons_v2/outline/chevron-right-46102eb0.svg#root">
                </use>
              </svg>
            </span>
          </button>
          <button className="p-3 group relative flex items-center">
            Company
            <span className="text-[#656A7B]">
              <svg className="ml-[6px]  w-[11px] h-[11px] inline" style={{"-CurrentColor":"currentColor"}}>
                <use href="/assets/icons/heroicons_v2/outline/chevron-right-46102eb0.svg#root">
                </use>
              </svg>
            </span>
          </button>
          <a className="p-3" href="/enterprise">Enterprise</a>
        </div>
        <div className="js-menu-section hidden">
          <button className="mb-2 p-3 group relative flex items-center">
            <svg className="mr-[6px]  w-[11px] h-[11px] inline" style={{"-CurrentColor":"currentColor"}}>
              <use href="/assets/icons/heroicons_v2/outline/chevron-left-57aa5924.svg#root">
              </use>
            </svg>
            Back
          </button>
          <div className="grid md:grid-cols-2 w-full min-[1100px]:grid-cols-3">
            <div className="flex-1 py-3 flex flex-col gap-1 border-b md:border-r relative md:pl-[17px] md:pr-[17px] border-[#727DA112] min-[1100px]:border-b-0">
              <a className="block px-2 flex gap-2 transition py-[10px] hover:bg-[#727DA1]/15 rounded leading-[145%]" href="/ai-sre">
                <span className="text-[#7C87F7]">
                </span>
                <div>
                </div>
              </a>
              <a className="block px-2 flex gap-2 transition py-[10px] hover:bg-[#727DA1]/15 rounded leading-[145%]" href="/incident-management">
                <span className="text-[#7C87F7]">
                </span>
                <div>
                </div>
              </a>
              <a className="block px-2 flex gap-2 transition py-[10px] hover:bg-[#727DA1]/15 rounded leading-[145%]" href="/uptime">
                <span className="text-[#7C87F7]">
                </span>
                <div>
                </div>
              </a>
              <a className="block px-2 flex gap-2 transition py-[10px] hover:bg-[#727DA1]/15 rounded leading-[145%]" href="/status-page">
                <span className="text-[#7C87F7]">
                </span>
                <div>
                </div>
              </a>
            </div>
            <div className="flex-1 py-3 flex flex-col gap-1 border-b relative md:pl-[17px] md:pr-[17px] border-[#727DA112] min-[1100px]:border-b-0 min-[1100px]:border-r">
              <a className="block px-2 flex gap-2 transition py-[10px] hover:bg-[#727DA1]/15 rounded leading-[145%]" href="/tracing">
                <span className="text-[#7C87F7]">
                </span>
                <div>
                </div>
              </a>
              <a className="block px-2 flex gap-2 transition py-[10px] hover:bg-[#727DA1]/15 rounded leading-[145%]" href="/log-management">
                <span className="text-[#7C87F7]">
                </span>
                <div>
                </div>
              </a>
              <a className="block px-2 flex gap-2 transition py-[10px] hover:bg-[#727DA1]/15 rounded leading-[145%]" href="/infrastructure-monitoring">
                <span className="text-[#7C87F7]">
                </span>
                <div>
                </div>
              </a>
            </div>
            <div className="flex-1 mt-2 md:mt-0 py-3 flex flex-col gap-1 md:pl-[17px] md:pr-5">
              <a className="block px-2 flex gap-2 transition py-[10px] hover:bg-[#727DA1]/15 rounded leading-[145%]" href="/real-user-monitoring">
                <span className="text-[#7C87F7]">
                </span>
                <div>
                </div>
              </a>
              <a className="block px-2 flex gap-2 transition py-[10px] hover:bg-[#727DA1]/15 rounded leading-[145%]" href="/error-tracking">
                <span className="text-[#7C87F7]">
                </span>
                <div>
                </div>
              </a>
              <a className="block px-2 flex gap-2 transition py-[10px] hover:bg-[#727DA1]/15 rounded leading-[145%]" href="/warehouse">
                <span className="text-[#7C87F7]">
                </span>
                <div>
                </div>
              </a>
            </div>
          </div>
        </div>
        <div className="js-menu-section hidden flex flex-col gap-1">
          <button className="mb-2 p-3 group relative flex items-center">
            <svg className="mr-[6px]  w-[11px] h-[11px] inline" style={{"-CurrentColor":"currentColor"}}>
              <use href="/assets/icons/heroicons_v2/outline/chevron-left-57aa5924.svg#root">
              </use>
            </svg>
            Back
          </button>
          <a className="block px-2 flex items-center gap-2 transition py-[6px] hover:bg-[#727DA1]/15 rounded-[6px] leading-[145%] md:hidden" href="https://betterstack.com/community">
            <span className="text-neutral-200">
              <svg className="mx-[2px]  w-4 h-4 inline" style={{"-CurrentColor":"currentColor"}}>
                <use href="/assets/icons/heroicons_v2/solid/users-c09a1e92.svg#root">
                </use>
              </svg>
            </span>
            Community home
          </a>
          <a className="block px-2 flex items-center gap-2 transition py-[6px] hover:bg-[#727DA1]/15 rounded-[6px] leading-[145%]" href="https://betterstack.com/community/guides">
            <span className="text-neutral-200">
              <svg style={{"-CurrentColor":"currentColor"}} width="20" height="20" alt>
                <use href="/assets/v2/guides-fa8300b6.svg#root">
                </use>
              </svg>
            </span>
            Guides
          </a>
          <a className="block px-2 flex items-center gap-2 transition py-[6px] hover:bg-[#727DA1]/15 rounded-[6px] leading-[145%]" href="https://betterstack.com/community/questions">
            <span className="text-neutral-200">
              <svg style={{"-CurrentColor":"currentColor"}} width="20" height="20" alt>
                <use href="/assets/v2/questions-ae0ab73b.svg#root">
                </use>
              </svg>
            </span>
            Questions
          </a>
          <a className="block px-2 flex items-center gap-2 transition py-[6px] hover:bg-[#727DA1]/15 rounded-[6px] leading-[145%]" href="https://betterstack.com/community/comparisons">
            <span className="text-neutral-200">
              <svg style={{"-CurrentColor":"currentColor"}} width="20" height="20" alt>
                <use href="/assets/v2/comparisons-e0f4ca1e.svg#root">
                </use>
              </svg>
            </span>
            Comparisons
          </a>
        </div>
        <div className="js-menu-section hidden pb-5 flex flex-col gap-1">
          <button className="mb-2 p-3 group relative flex items-center">
            <svg className="mr-[6px]  w-[11px] h-[11px] inline" style={{"-CurrentColor":"currentColor"}}>
              <use href="/assets/icons/heroicons_v2/outline/chevron-left-57aa5924.svg#root">
              </use>
            </svg>
            Back
          </button>
          <a className="block px-2 flex items-center gap-2 transition py-[6px] hover:bg-[#727DA1]/15 rounded-[6px] leading-[145%]" href="/careers">
            <span className="text-neutral-200">
              <svg style={{"-CurrentColor":"currentColor"}} width="20" height="20" alt>
                <use href="/assets/v2/ship-38e68322.svg#root">
                </use>
              </svg>
            </span>
            Work at Better Stack
          </a>
          <a className="block px-2 flex items-center gap-2 transition py-[6px] hover:bg-[#727DA1]/15 rounded-[6px] leading-[145%]" href="/careers/engineering">
            <span className="text-neutral-200">
              <svg style={{"-CurrentColor":"currentColor"}} width="20" height="20" alt>
                <use href="/assets/v2/code-05597a86.svg#root">
                </use>
              </svg>
            </span>
            Engineering
          </a>
          <a className="block px-2 flex items-center gap-2 transition py-[6px] hover:bg-[#727DA1]/15 rounded-[6px] leading-[145%]" href="/security">
            <span className="text-neutral-200">
              <svg className="w-5 h-5 inline" style={{"-CurrentColor":"currentColor"}} width="20" height="20" alt>
                <use href="/assets/icons/heroicons_v2/solid/shield-check-f947ade1.svg#root">
                </use>
              </svg>
            </span>
            Security
          </a>
          <a className="block px-2 flex items-center gap-2 transition py-[6px] hover:bg-[#727DA1]/15 rounded-[6px] leading-[145%]" href="https://betterstack.com/community/blog">
            <span className="text-neutral-200">
              <svg style={{"-CurrentColor":"currentColor"}} width="20" height="20" alt>
                <use href="/assets/v2/blog-0647ef17.svg#root">
                </use>
              </svg>
            </span>
            Blog
          </a>
          <a className="block px-2 flex items-center gap-2 transition py-[6px] hover:bg-[#727DA1]/15 rounded-[6px] leading-[145%]" href="https://betterstack.com/tag/changelog">
            <span className="text-neutral-200">
              <svg className="w-5 h-5 inline" style={{"-CurrentColor":"currentColor"}}>
                <use href="/assets/icons/heroicons_v2/solid/newspaper-ea89647a.svg#root">
                </use>
              </svg>
            </span>
            Changelog
          </a>
        </div>
      </div>
    </nav>
  </header>
  )
}
