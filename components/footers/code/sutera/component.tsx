// SuteraFooter
// Source: https://www.sutera.ch/
// Category: footers
// Style: Swiss minimalist, two-column lectures/writing, logo, contact pills

export function SuteraFooter() {
  return (
    <footer className="px-5 md:px-6">
      {/* Lectures, Talks & Writing */}
      <div className="min-h-dvh pt-[12.43svh] md:w-9/12 md:ml-auto md:flex md:flex-wrap md:items-start md:justify-between md:min-h-[unset] md:mb-[16.75svh] md:pt-[13.4svh] lg:w-7/12 lg:pt-[31.31svh]">
        {/* Section heading */}
        <div className="text-[9.66svw] md:text-[4.67svw] lg:text-[4.62svw] leading-[0.9] font-serif flex justify-between items-start md:w-full md:mb-[1.64em] lg:mb-[0.875em]">
          <h2>
            Lectures,
            <br className="md:hidden" />
            {" "}Talks &amp; Writing
          </h2>
        </div>

        {/* Teaching column */}
        <div className="mt-[6.21svh] md:w-[44.44%] md:mt-0 lg:w-[28.57%]">
          <div className="mb-[1.42em]">
            <p>Guest teaching and public speaking on HCI design and ethics at:</p>
          </div>
          <div className="text-[3.05svw] md:text-[1.43svw] lg:text-[0.69svw] leading-none">
            <div className="border-t border-black/20 py-[1.25em]">
              <a className="flex" href="https://ethz.ch/" target="_blank" rel="noopener noreferrer">ETH Zurich</a>
              <div className="text-[#9e9e9e] mt-[0.15em]">Swiss Federal Institute of Technology</div>
            </div>
            <div className="border-t border-black/20 py-[1.25em]">
              <a className="flex" href="https://www.zhdk.ch/" target="_blank" rel="noopener noreferrer">ZHdK</a>
              <div className="text-[#9e9e9e] mt-[0.15em]">Zurich University of the Arts</div>
            </div>
            <div className="border-t border-black/20 py-[1.25em]">
              <a className="flex" href="https://www.rca.ac.uk/" target="_blank" rel="noopener noreferrer">RCA</a>
              <div className="text-[#9e9e9e] mt-[0.15em]">Royal College of Art, London</div>
            </div>
          </div>
        </div>

        {/* Writing column */}
        <div className="mt-[8.7svh] md:w-[44.44%] md:mt-0 lg:w-[28.57%] lg:mr-[28.57%]">
          <div className="mb-[1.42em]">
            <p>Writing about interaction design, ethics, and the human-machine connection. Publishing:</p>
          </div>
          <div className="text-[3.05svw] md:text-[1.43svw] lg:text-[0.69svw] leading-none lg:w-max lg:max-w-[150%]">
            <div className="border-t border-black/20 py-[1.25em]">
              <a className="flex" href="https://developers.meta.com/horizon/design" target="_blank" rel="noopener noreferrer">Meta Horizon Human Interface Guidelines</a>
            </div>
            <div className="border-t border-black/20 py-[1.25em]">
              <a className="flex" href="https://medium.com/@sutera." target="_blank" rel="noopener noreferrer">Medium</a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="md:flex md:items-end md:justify-between">
        {/* Logo + avatar */}
        <div className="lg:w-[40%] flex flex-col items-center md:flex-row-reverse md:relative md:-left-5 lg:-left-6 md:items-end lg:justify-end">
          <div className="flex flex-col items-center md:items-start md:pl-10 md:w-max md:justify-end">
            <img
              className="w-1/2 md:w-[22.78svw] lg:w-[10.99svw]"
              alt="Sutera Logo"
              src="https://sutera.cdn.prismic.io/sutera/aQDQxLpReVYa3wMY_Sutera.svg"
            />
            <div className="mt-[1.42em] mb-[0.35em] leading-[0.9]">
              <p>Currently in Zurich, Switzerland</p>
            </div>
            <div className="text-[3.05svw] md:text-[1.43svw] lg:text-[0.69svw] mb-[1.66em] leading-[0.9] text-[#9e9e9e] md:mb-6">
              Sutera website 2025 -- made by{" "}
              <a href="https://okeystudio.com" target="_blank" rel="noopener noreferrer" className="underline">Okey Studio</a>
            </div>
          </div>
          <div className="w-1/2 md:w-[16.18svw] lg:w-[15.04svw]">
            <img
              className="w-full aspect-square object-cover"
              src="https://images.prismic.io/sutera/aWn6OAIvOtkhBo03_ezgif-870566c2dd439991.webp?auto=format,compress&rect=40,0,400,400&w=365&h=365"
              alt="Portrait"
              width={365}
              height={365}
              loading="lazy"
            />
          </div>
        </div>

        {/* Back to top */}
        <div className="lg:w-[20%] mt-[3.1svh] flex justify-end md:justify-start md:mb-6 lg:justify-center">
          <div className="w-1/6 flex flex-col items-center text-[3.05svw] md:text-[1.43svw] lg:text-[0.69svw] cursor-pointer">
            <svg className="w-[1.33em]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 18 39">
              <rect fill="none" stroke="black" x="0.5" y="0.5" width="17" height="38" rx="2.5" />
            </svg>
            <div className="mt-[0.5em]">top</div>
          </div>
        </div>

        {/* Contact + social */}
        <div className="lg:w-[40%] mt-[6.21svh] mb-[35px] flex items-end md:flex-col md:text-right md:w-3/12 md:mb-6 lg:flex-row lg:justify-end lg:text-left">
          <div className="leading-[0.9] text-[4.07svw] md:text-[1.91svw] lg:text-[0.92svw] md:mb-[1.42em] lg:mr-[2.87em] lg:mb-0">
            <p>Reach out to me<br />over here at:</p>
          </div>
          <div className="flex-1 pl-[1.8em] flex justify-between md:pl-0 md:flex-none">
            <a className="block border border-black rounded-[10px] px-[0.57em] py-[0.15em] leading-none" href="https://www.linkedin.com/in/stellamuehlhaus/" target="_blank" rel="noopener noreferrer">Linkedin</a>
            <a className="block border border-black rounded-[10px] px-[0.57em] py-[0.15em] leading-none md:ml-[1.42em]" href="https://www.instagram.com/stellamuehlhaus/" target="_blank" rel="noopener noreferrer">Instagram</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
