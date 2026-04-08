// NeonNavbar
// Source: http://www.neonrated.com
// Category: navbars
// Auto-extracted from production site

export function NeonNavbar() {
  return (
  <header className="header-width pointer-events-auto fixed left-0 right-0 top-[2rem] z-[110] mx-auto text-black opacity-0 md:top-[3.5rem]">
    <div className="relative h-[5rem] w-full border border-[rgba(0,0,0,0.05)] bg-white transition-colors duration-500 theme-enabled:bg-[var(--theme-primary)] theme-enabled:text-[var(--theme-secondary)]" style={{"borderRadius":"3px"}}>
    </div>
    <div className="absolute left-0 top-0 z-[2] flex h-[5rem] w-full items-center">
      <div className="flex w-full items-center justify-between px-[1.6rem]">
        <div className="flex flex-row items-center gap-[1.5rem] md:gap-[1rem] lg:gap-[1.5rem] transition-transform duration-300 ease-[var(--ease-snappy)]">
          <button className="flex h-[1.5rem] w-[2.5rem] items-center justify-center" aria-label="Open Menu" name="Open Menu">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="19" viewBox="0 0 24 19" fill="none">
              <line x1="24" x2="0" y1="7.5" y2="7.5" stroke="currentColor">
              </line>
              <line x1="24" x2="0" y1="11.5" y2="11.5" stroke="currentColor">
              </line>
            </svg>
          </button>
          <a href="/">
            {/* SVG icon - 6623 bytes */}
          </a>
        </div>
        <div className="flex flex-row items-center gap-[0.4rem] transition-transform duration-300 ease-[var(--ease-snappy)] *:min-h-[2.4rem] *:min-w-[2.4rem] *:flex *:items-center *:justify-center">
          <button aria-label="Search" name="Search">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M14 14L11.1047 11.1047M11.1047 11.1047C11.6 10.6094 11.9928 10.0215 12.2608 9.37442C12.5289 8.72734 12.6668 8.0338 12.6668 7.33341C12.6668 6.63302 12.5289 5.93948 12.2608 5.2924C11.9928 4.64532 11.6 4.05737 11.1047 3.56212C10.6094 3.06687 10.0215 2.67401 9.37442 2.40598C8.72734 2.13795 8.0338 2 7.33341 2C6.63302 2 5.93948 2.13795 5.2924 2.40598C4.64532 2.67401 4.05737 3.06687 3.56212 3.56212C2.56191 4.56233 2 5.9189 2 7.33341C2 8.74792 2.56191 10.1045 3.56212 11.1047C4.56233 12.1049 5.9189 12.6668 7.33341 12.6668C8.74792 12.6668 10.1045 12.1049 11.1047 11.1047Z" stroke="black" strokeLinecap="round" strokeLinejoin="round">
              </path>
            </svg>
          </button>
          <button className="relative" aria-label="Open Wishlist" name="wishlist">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M1.99282 7.8262C1.66566 7.50122 1.40646 7.11437 1.23031 6.68821C1.05416 6.26204 0.964594 5.80508 0.966821 5.34395C0.966821 4.41131 1.33731 3.51687 1.99679 2.8574C2.65626 2.19792 3.5507 1.82743 4.48334 1.82743C5.79066 1.82743 6.93249 2.53901 7.53651 3.5981H8.46322C8.77028 3.0595 9.2146 2.6119 9.75092 2.30086C10.2872 1.98982 10.8964 1.82647 11.5164 1.82743C12.449 1.82743 13.3435 2.19792 14.0029 2.8574C14.6624 3.51687 15.0329 4.41131 15.0329 5.34395C15.0329 6.31203 14.6192 7.20564 14.0069 7.8262L7.99986 13.825L1.99282 7.8262ZM14.5861 8.41367C15.3721 7.61935 15.8603 6.54371 15.8603 5.34395C15.8603 4.19187 15.4027 3.08697 14.588 2.27232C13.7734 1.45768 12.6685 1.00001 11.5164 1.00001C10.0684 1.00001 8.78591 1.70332 7.99986 2.79551C7.59865 2.23824 7.07035 1.78467 6.45878 1.47241C5.84722 1.16015 5.17001 0.998209 4.48334 1.00001C3.33126 1.00001 2.22636 1.45768 1.41171 2.27232C0.597068 3.08697 0.139404 4.19187 0.139404 5.34395C0.139404 6.54371 0.62758 7.61935 1.41363 8.41367L7.99986 14.9999L14.5861 8.41367Z" fill="currentColor">
              </path>
            </svg>
          </button>
          <a aria-label="My Account" href="/account">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M13.4446 15.0002V13.4446C13.4446 12.6195 13.1168 11.8282 12.5333 11.2447C11.9499 10.6613 11.1586 10.3335 10.3334 10.3335H5.66678C4.84166 10.3335 4.05033 10.6613 3.46689 11.2447C2.88344 11.8282 2.55566 12.6195 2.55566 13.4446V15.0002M11.1119 4.11111C11.1119 5.82933 9.71898 7.22222 8.00076 7.22222C6.28254 7.22222 4.88965 5.82933 4.88965 4.11111C4.88965 2.39289 6.28254 1 8.00076 1C9.71898 1 11.1119 2.39289 11.1119 4.11111Z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
              </path>
            </svg>
          </a>
          <button className="relative" aria-label="Open Cart" name="cart">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M1.69995 3.8L3.79995 1H12.2L14.3 3.8M1.69995 3.8V13.6C1.69995 13.9713 1.84745 14.3274 2.11 14.5899C2.37255 14.8525 2.72865 15 3.09995 15H12.9C13.2713 15 13.6273 14.8525 13.8899 14.5899C14.1525 14.3274 14.3 13.9713 14.3 13.6V3.8M1.69995 3.8H14.3M10.8 6.6C10.8 7.34261 10.505 8.0548 9.97985 8.5799C9.45475 9.105 8.74256 9.4 7.99995 9.4C7.25734 9.4 6.54515 9.105 6.02005 8.5799C5.49495 8.0548 5.19995 7.34261 5.19995 6.6" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
              </path>
            </svg>
          </button>
        </div>
      </div>
    </div>
  </header>
  )
}
