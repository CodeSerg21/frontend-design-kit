// SignificaNavbar
// Source: https://significa.co/
// Category: navbars
// Auto-extracted from production site

export function SignificaNavbar() {
  return (
  <header className="ease-[cubic-bezier(0.90, 0, 0.05, 1)] fixed z-30 w-full border-b bg-background/95 backdrop-blur-md transition-[transform,border-color] duration-300 border-b-transparent translate-y-0">
    <div className="container mx-auto flex items-center justify-between px-container py-4">
      <div className="flex items-center gap-2">
        <a aria-label="Go to homepage" href="/">
          {/* SVG icon - 3610 bytes */}
        </a>
      </div>
      <div className="flex items-center gap-8">
        <div className="hidden items-center gap-6 text-base font-medium leading-relaxed md:flex">
          <a className="bg-gradient-to-r from-[var(--link-underline-color)] to-[var(--link-underline-color)] bg-[size:0_var(--link-underline-width)] bg-[100%_100%] bg-no-repeat outline-none transition-[background-size] delay-100 duration-300 ease-smooth hover:bg-[size:100%_var(--link-underline-width)] hover:bg-[0_100%] focus-visible:opacity-60 svelte-16zjusf" href="/projects">Projects</a>
          <a className="bg-gradient-to-r from-[var(--link-underline-color)] to-[var(--link-underline-color)] bg-[size:0_var(--link-underline-width)] bg-[100%_100%] bg-no-repeat outline-none transition-[background-size] delay-100 duration-300 ease-smooth hover:bg-[size:100%_var(--link-underline-width)] hover:bg-[0_100%] focus-visible:opacity-60 svelte-16zjusf" href="/services">Services</a>
          <a className="bg-gradient-to-r from-[var(--link-underline-color)] to-[var(--link-underline-color)] bg-[size:0_var(--link-underline-width)] bg-[100%_100%] bg-no-repeat outline-none transition-[background-size] delay-100 duration-300 ease-smooth hover:bg-[size:100%_var(--link-underline-width)] hover:bg-[0_100%] focus-visible:opacity-60 svelte-16zjusf" href="/about">About</a>
        </div>
        <div className="flex items-center gap-4">
          <div className="hidden [@media(min-width:400px)]:block">
            <a className="group relative inline-flex items-center justify-center gap-1.5 overflow-hidden whitespace-nowrap text-md font-medium leading-none outline-none transition-all hover:ring-4 focus-visible:ring-4 active:scale-[0.98] active:ring-2 disabled:pointer-events-none disabled:opacity-60 bg-foreground text-background h-11 rounded-md px-5" role="button" tabIndex="0" href="/get-a-quote">
              <span>Get a quote</span>
            </a>
          </div>
          <button className="group relative inline-flex items-center justify-center gap-1.5 overflow-hidden whitespace-nowrap text-md font-medium leading-none outline-none transition-all hover:ring-4 focus-visible:ring-4 active:scale-[0.98] active:ring-2 disabled:pointer-events-none disabled:opacity-60 text-foreground border-border hover:border-border-active focus-visible:border-border-active active:border-border-active border h-11 rounded-md px-5" role="button" tabIndex="0" aria-label="Open menu">
            <i aria-hidden="true">
              <svg width="16" height="16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path fill="currentColor" d="M3 7h2v2H3zM7 7h2v2H7zM11 7h2v2h-2z">
                </path>
                <path d="M8.6 8.8c-.5 0-1.2.1-1.4-.4 0-.2-.2-.7.1-.7.2 0 .2-.3.5-.3.1 0 .5 0 .6.2M11.7 8.6l-.3-.3V8c0-.3.1-.3.4-.4.2-.1.5-.2.7 0l.2.4v.5M4.3 8.6c.2 0 .3-.2.4-.3V8c0-.3-.2-.3-.4-.4-.2-.1-.6-.2-.8 0l-.1.4v.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
                </path>
              </svg>
            </i>
          </button>
        </div>
      </div>
    </div>
  </header>
  )
}
