// PolliniNavbar
// Source: https://www.pollini.com/
// Category: navbars
// Style: Luxury Italian fashion, black announcement bar, centered logo, minimal icons
// Tailwind-native — copy-paste ready

export function PolliniNavbar() {
  return (
    <header className="relative z-50 w-full bg-white text-black">
      {/* Announcement bar */}
      <div className="flex items-center justify-center bg-black px-4 py-2 text-center text-xs text-white">
        <p className="flex-1 text-center">
          Il servizio clienti e disponibile solo nei giorni feriali. Durante le
          festivita pasquali potrebbero verificarsi lievi ritardi
          nell&apos;elaborazione delle richieste.
        </p>
        <button
          type="button"
          className="ml-3 flex-shrink-0 p-1 text-white hover:opacity-70 transition-opacity"
          aria-label="Close announcement"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12.6364 0.621396L0.517578 12.7402L1.27714 13.4998L13.396 1.38096L12.6364 0.621396Z" fill="white" />
            <path d="M1.26737 0.499961L0.507812 1.25952L12.6267 13.3784L13.3862 12.6188L1.26737 0.499961Z" fill="white" />
          </svg>
        </button>
      </div>

      {/* Main nav bar */}
      <div className="flex items-center justify-between px-5 py-3 md:px-10">
        {/* Logo */}
        <a href="/" className="block w-[120px] md:w-[162px] text-black">
          <svg viewBox="0 0 162 41" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M41.3719 10.3027C34.0087 10.3027 28.0386 16.2729 28.0386 23.6361C28.0386 30.9993 34.0087 36.9694 41.3719 36.9694C48.7351 36.9694 54.7052 30.9993 54.7052 23.6361C54.7052 16.2729 48.7351 10.3027 41.3719 10.3027ZM41.3719 30.304C37.6891 30.304 34.7065 27.3189 34.7065 23.6361C34.7065 19.9532 37.6916 16.9681 41.3719 16.9681C45.0522 16.9681 48.0373 19.9532 48.0373 23.6361C48.0373 27.3189 45.0522 30.304 41.3719 30.304Z" fill="currentColor" />
            <path d="M114.706 11.6378L116.039 10.3027H106.706L108.018 11.6152V35.6595L106.706 36.9719H108.018H114.706H116.039L114.706 35.6368V11.6378Z" fill="currentColor" />
            <path d="M66.7065 30.9715L67.3716 30.304H77.3722L78.7048 28.9714V36.9694H58.7061L60.0386 35.6393V11.6378L58.7061 10.3027H68.0391L66.7065 11.6378V30.9715Z" fill="currentColor" />
            <path d="M148.039 36.9719L146.706 35.6368V11.6378L148.039 10.3027L138.706 10.3053L140.018 11.6152V25.6085L140.686 26.2735H140.018L128.02 10.3027H120.04L121.372 11.6378V35.6368L120.04 36.9719H129.373L128.02 35.6368V21.6385L127.352 20.9709H128.02L140.048 36.9719H148.039Z" fill="currentColor" />
            <path d="M10.7086 0.972168H0.0429688L1.37807 2.30727V39.6396L0.0429688 40.9722H9.37605L8.04347 39.6396V27.6388H10.7111C18.0743 27.6388 24.0445 21.6712 24.0445 14.308C24.0445 6.94484 18.0743 0.974688 10.7111 0.974688M10.7111 20.9759H8.71102L8.046 21.641V6.97507L8.711 7.64261H10.7111C14.394 7.64261 17.3766 10.6277 17.3766 14.3105C17.3766 17.9934 14.3915 20.9785 10.7111 20.9785" fill="currentColor" />
            <path d="M90.7041 30.9715L91.3692 30.3039L101.37 30.3014L102.702 28.9713V36.9693H82.7036L84.0387 35.6367V11.6378L82.7036 10.3052H92.0367L90.7041 11.6378V30.9715Z" fill="currentColor" />
            <path d="M160.062 11.6378L161.392 10.3027H152.061L153.373 11.6152V35.6595L152.061 36.9719H153.373H160.062H161.394L160.062 35.6368V11.6378Z" fill="currentColor" />
          </svg>
        </a>

        {/* Desktop navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <a href="/donna" className="text-sm uppercase tracking-wider hover:opacity-60 transition-opacity">
            Donna
          </a>
          <a href="/uomo" className="text-sm uppercase tracking-wider hover:opacity-60 transition-opacity">
            Uomo
          </a>
          <a href="/heritage" className="text-sm uppercase tracking-wider hover:opacity-60 transition-opacity">
            Linea Heritage
          </a>
          <a href="/world" className="text-sm uppercase tracking-wider hover:opacity-60 transition-opacity">
            World of Pollini
          </a>
        </nav>

        {/* Utility icons */}
        <ul className="flex items-center gap-4">
          {/* Search */}
          <li className="flex items-center gap-1.5 cursor-pointer hover:opacity-60 transition-opacity">
            <span className="hidden md:inline text-xs uppercase tracking-wider">Cerca</span>
            <svg className="w-4 h-4" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M16.1477 16.0077L11.9646 11.9146C14.4206 9.33638 14.3666 5.26973 11.8027 2.74469C9.18479 0.166485 4.94756 0.166485 2.32964 2.74469C-0.288267 5.32289 -0.288267 9.49585 2.32964 12.0741C3.62506 13.3498 5.35234 14.0143 7.07962 14.0143C8.61808 14.0143 10.1563 13.5092 11.3979 12.4727L15.5812 16.5926L16.1477 16.0077ZM2.92322 11.5157C0.629082 9.2564 0.629082 5.56196 2.92322 3.30271C4.08364 2.15989 5.56808 1.60163 7.0794 1.60163C8.59072 1.60163 10.1021 2.15989 11.2356 3.30271C13.5297 5.56205 13.5297 9.2565 11.2356 11.5157C8.94163 13.7751 5.21727 13.7751 2.92322 11.5157Z" fill="currentColor" stroke="currentColor" strokeWidth="0.3" />
            </svg>
          </li>

          {/* Language selector (desktop) */}
          <li className="hidden md:block">
            <button type="button" className="text-xs uppercase tracking-wider hover:opacity-60 transition-opacity">
              it | EUR
            </button>
          </li>

          {/* Account (desktop) */}
          <li className="hidden md:block">
            <a href="/account" aria-label="Account" className="block w-[18px] h-[18px] hover:opacity-60 transition-opacity">
              <svg viewBox="0 0 19 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path fillRule="evenodd" clipRule="evenodd" d="M4.56388 11.3582H14.0965L18.3303 18.348L17.3341 19L13.4466 12.5818H5.21382L1.32629 19L0.330078 18.348L4.56388 11.3582Z" fill="currentColor" stroke="currentColor" strokeWidth="0.5" />
                <path fillRule="evenodd" clipRule="evenodd" d="M9.26621 8.30881C10.9466 8.30881 12.3088 6.94659 12.3088 5.26621C12.3088 3.58583 10.9466 2.2236 9.26621 2.2236C7.58583 2.2236 6.2236 3.58583 6.2236 5.26621C6.2236 6.94659 7.58583 8.30881 9.26621 8.30881ZM9.26621 9.53242C11.6224 9.53242 13.5324 7.62237 13.5324 5.26621C13.5324 2.91005 11.6224 1 9.26621 1C6.91005 1 5 2.91005 5 5.26621C5 7.62237 6.91005 9.53242 9.26621 9.53242Z" fill="currentColor" stroke="currentColor" strokeWidth="0.5" />
              </svg>
            </a>
          </li>

          {/* Wishlist */}
          <li>
            <a href="/wishlist" aria-label="Wishlist" className="block w-[20px] h-[20px] hover:opacity-60 transition-opacity">
              <svg viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path fillRule="evenodd" clipRule="evenodd" d="M9.25518 3.28433C7.13975 1.1689 4.03229 0.00326329 1.91671 2.11869C-0.198876 4.23411 -0.198719 7.69551 1.91671 9.81109L10.2156 19L18.4125 9.81109C20.5285 7.69546 20.5283 4.23427 18.4129 2.11869C16.2975 0.00326329 13.2923 1.1689 11.1767 3.28433L10.2159 4.24508L9.25518 3.28433Z" fill="currentColor" />
              </svg>
            </a>
          </li>

          {/* Cart */}
          <li>
            <button type="button" aria-label="Shopping bag" className="relative block w-[20px] h-[20px] hover:opacity-60 transition-opacity">
              <svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path fillRule="evenodd" clipRule="evenodd" d="M5.81836 1H14.1814V7.81571H13.0184V2.20446H6.98144V7.81571H5.81836V1Z" fill="currentColor" stroke="currentColor" strokeWidth="0.3" />
                <path fillRule="evenodd" clipRule="evenodd" d="M17.8369 5.52502H2.16308V17.7955H17.8369V5.52502ZM1 4.32056V18.9999H19V4.32056H1Z" fill="currentColor" stroke="currentColor" strokeWidth="0.3" />
              </svg>
              <span className="absolute -top-1.5 -right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-black text-[10px] text-white">
                0
              </span>
            </button>
          </li>

          {/* Mobile menu toggle */}
          <li className="md:hidden">
            <button type="button" aria-label="Menu" className="flex flex-col gap-1.5 w-[26px] hover:opacity-60 transition-opacity">
              <span className="block h-px w-full bg-current" />
              <span className="block h-px w-full bg-current" />
            </button>
          </li>
        </ul>
      </div>
    </header>
  )
}
