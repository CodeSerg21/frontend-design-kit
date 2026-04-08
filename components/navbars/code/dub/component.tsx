// DubNavbar
// Source: https://dub.co/
// Category: navbars
// Auto-extracted from production site

export function DubNavbar() {
  return (
  <nav className="fixed inset-0 z-20 hidden max-h-screen w-full overflow-y-auto bg-white px-5 py-16 lg:hidden dark:bg-black dark:text-white/70">
    <ul className="grid divide-y divide-neutral-200 dark:divide-white/[0.15]">
      <li className="py-3">
        <div className="overflow-hidden">
          <div className="h-max">
            <button className="flex w-full justify-between">
              <p className="font-semibold">Product</p>
              <svg className="lucide lucide-chevron-down h-5 w-5 text-neutral-500 transition-all dark:text-white/50" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m6 9 6 6 6-6">
                </path>
              </svg>
            </button>
          </div>
        </div>
      </li>
      <li className="py-3">
        <div className="overflow-hidden">
          <div className="h-max">
            <button className="flex w-full justify-between">
              <p className="font-semibold">Solutions</p>
              <svg className="lucide lucide-chevron-down h-5 w-5 text-neutral-500 transition-all dark:text-white/50" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m6 9 6 6 6-6">
                </path>
              </svg>
            </button>
          </div>
        </div>
      </li>
      <li className="py-3">
        <div className="overflow-hidden">
          <div className="h-max">
            <button className="flex w-full justify-between">
              <p className="font-semibold">Resources</p>
              <svg className="lucide lucide-chevron-down h-5 w-5 text-neutral-500 transition-all dark:text-white/50" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m6 9 6 6 6-6">
                </path>
              </svg>
            </button>
          </div>
        </div>
      </li>
      <li className="py-3">
        <a className="flex w-full font-semibold capitalize" href="/enterprise">Enterprise</a>
      </li>
      <li className="py-3">
        <a className="flex w-full font-semibold capitalize" href="/customers">Customers</a>
      </li>
      <li className="py-3">
        <a className="flex w-full font-semibold capitalize" href="/pricing">Pricing</a>
      </li>
      <li className="py-3 min-[281px]:hidden">
        <a className="flex w-full font-semibold capitalize" href="https://app.dub.co/login">Log in</a>
      </li>
      <li className="py-3 min-[281px]:hidden">
        <a className="flex w-full font-semibold capitalize" href="https://app.dub.co/register">Sign Up</a>
      </li>
    </ul>
  </nav>
  )
}
