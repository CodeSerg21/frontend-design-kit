// SuteraHero
// Source: https://www.sutera.ch/
// Category: heroes
// Style: Swiss minimalist, full-height with decorative SVG, bio card, etymology box

export function SuteraHero() {
  return (
    <section className="relative px-5 mb-[3.73svh] md:px-6 md:h-dvh md:flex md:flex-col md:pb-6 lg:h-dvh lg:flex lg:flex-col lg:justify-between lg:pb-6">
      {/* Top section */}
      <div className="h-dvh flex flex-col pt-[7.46svh] pb-5 md:flex-1 md:h-auto md:pt-[6.46svh] lg:h-auto">
        {/* Globe icon - tablet/desktop */}
        <div className="w-[3.61em] mx-auto hidden md:block">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 51.6 28.6">
            <circle cx="25.8" cy="14.3" r="13.8" fill="none" stroke="#000" strokeMiterlimit={10} />
            <ellipse cx="25.8" cy="14.3" rx="25.3" ry="13.8" fill="none" stroke="#000" strokeMiterlimit={10} />
            <line x1="0.5" y1="14.3" x2="51.1" y2="14.3" fill="none" stroke="#000" strokeMiterlimit={10} />
            <line x1="25.8" y1="0.5" x2="25.8" y2="28.2" fill="none" stroke="#000" strokeMiterlimit={10} />
          </svg>
        </div>

        {/* Main Title */}
        <div className="text-[11.19svw] leading-[0.92] md:text-[7.19svw] lg:text-[4.62svw] z-[2] w-max font-serif tracking-tight">
          <h1>
            Reality,
            <br />
            By Design
          </h1>
        </div>

        {/* Center content area */}
        <div className="flex-1 flex flex-col justify-between md:relative md:justify-center md:pt-[12svh] lg:pt-0 lg:absolute lg:w-full lg:justify-center lg:items-center inset-px">
          {/* Etymology card */}
          <div className="w-[61.67%] ml-auto relative mt-[4.1svh] z-[2] md:w-5/12 md:absolute md:right-0 md:-top-[21%] lg:w-[24.69%] lg:top-[22.5%] lg:right-[8.4%]">
            <div className="absolute top-0 left-[5.5%] right-0 pt-[0.71em] px-[0.71em] md:left-[32.5%] lg:left-[49%]">
              <div className="pb-[0.6em] border-b border-[#cbcbcb]">
                <div className="p-[0.42em] flex justify-between bg-[#cbcbcb]">
                  <div className="text-[4.07svw] md:text-[2.39svw] lg:text-[1.15svw] leading-[0.84em] font-serif font-bold">
                    SUTERA
                  </div>
                  <div className="text-[10px] leading-[0.84em]">/25</div>
                </div>
              </div>
              <div className="text-[3.05svw] md:text-[1.67svw] lg:text-[0.81svw] mt-[0.6em]">
                <div>su (underneath)</div>
                <div>+ tera (earth)</div>
                <div className="mt-[1em]">&rarr; underneath the earth</div>
              </div>
            </div>
          </div>

          {/* 3D Canvas placeholder */}
          <div className="select-none flex-1 lg:w-1/2 lg:min-w-[82svh] md:flex md:items-center">
            <div className="relative w-full flex justify-center scale-[1.15] md:scale-100 lg:scale-100">
              <div className="w-full aspect-square bg-neutral-50/50 rounded-full" />
            </div>
          </div>

          {/* Social links - mobile only */}
          <div className="md:hidden flex justify-center gap-4">
            <a className="block border border-black rounded-full px-[0.57em] py-[0.15em] leading-none" href="https://www.linkedin.com/in/stellamuehlhaus/" target="_blank" rel="noopener noreferrer">Linkedin</a>
            <a className="block border border-black rounded-full px-[0.57em] py-[0.15em] leading-none" href="https://medium.com/@sutera." target="_blank" rel="noopener noreferrer">Medium</a>
            <a className="block border border-black rounded-full px-[0.57em] py-[0.15em] leading-none" href="https://www.instagram.com/stellamuehlhaus/" target="_blank" rel="noopener noreferrer">Instagram</a>
          </div>
        </div>
      </div>

      {/* Bottom section */}
      <div className="z-[2] pt-[9.95svh] lg:flex lg:justify-between lg:items-end md:pt-0 md:flex md:justify-between md:items-end">
        {/* Core threads */}
        <div className="mb-[6.21svh] lg:mb-0 md:w-[37.5%] md:mb-0 lg:w-[16.67%]">
          <div className="relative tracking-tight mb-[0.7em] font-serif font-bold">
            <p>[Core threads of my work]</p>
          </div>
          <div className="flex items-center">
            <div className="border border-black w-[30%] md:w-1/4 lg:w-1/3">
              <div className="border-b border-black flex items-center justify-center py-[2.29svw] lg:py-1.5 lg:px-1">
                <div className="w-[54%] lg:w-full h-6 bg-neutral-100" />
              </div>
              <div className="max-h-[37svw] overflow-hidden flex items-end">
                <div className="w-full aspect-[3/4] bg-neutral-50" />
              </div>
            </div>
            <div className="pl-5 md:pl-6 text-[3.3svw] md:text-[1.55svw] lg:text-[0.75svw] flex-1 md:flex-none lg:flex-1">
              <ul>
                <li className="py-[0.61em] border-b border-black/10">HCI Design</li>
                <li className="py-[0.61em] border-b border-black/10">Spatial Computing</li>
                <li className="py-[0.61em] border-b border-black/10">Design Ethics</li>
                <li className="py-[0.61em]">Mixed Reality</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bio card */}
        <div className="md:w-[33.33%] lg:w-[15.83%]">
          <div className="text-white bg-black w-max rounded-t-sm p-[0.21em] leading-[0.9] -translate-y-px">
            <p>Not a studio -- just me</p>
          </div>
          <div className="relative flex items-center justify-center border border-black bg-white">
            <div className="p-[0.85em] tracking-tight leading-[0.95]">
              <p>
                I&apos;m Stella Muhlhaus and I currently work at Meta. On the side I
                give talks, workshops, and mentor, as well as writing on design
                and technology. This site is simply a collection of what I do and
                share info along the way.
              </p>
            </div>
          </div>

          {/* Social links - tablet/desktop */}
          <div className="hidden md:flex justify-between mt-[1.14em]">
            <a className="block border border-black rounded-[10px] px-[0.57em] py-[0.15em] leading-none" href="https://www.linkedin.com/in/stellamuehlhaus/" target="_blank" rel="noopener noreferrer">Linkedin</a>
            <a className="block border border-black rounded-[10px] px-[0.57em] py-[0.15em] leading-none" href="https://medium.com/@sutera." target="_blank" rel="noopener noreferrer">Medium</a>
            <a className="block border border-black rounded-[10px] px-[0.57em] py-[0.15em] leading-none" href="https://www.instagram.com/stellamuehlhaus/" target="_blank" rel="noopener noreferrer">Instagram</a>
          </div>
        </div>
      </div>
    </section>
  )
}
