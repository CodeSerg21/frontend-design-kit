// PassionfrootHeroe
// Source: https://www.passionfroot.me/
// Category: heroes
// Auto-extracted from production site

export function PassionfrootHeroe() {
  return (
  <section className="pt-0 2xl:pt-3 w-full bg-brand-surface shadow-border-strong" id="hero-section">
    <div className="relative flex flex-col items-center overflow-hidden min-h-[calc(100dvh+128px)] md:min-h-[calc(100dvh-114px)] lg:min-h-[calc(100dvh-114px)] xl:min-h-[1192px] max-w-480 w-full mx-auto pt-22 md:pt-20 lg:pt-32 xl:pt-32 rounded-b-xl 2xl:rounded-xl">
      <div className="absolute inset-x-0 -bottom-[100px] z-0 overflow-hidden bg-[#190922] md:-top-[50px]!" style={{"top":"-160px","transform":"none"}}>
        <img className="absolute inset-0 w-full object-cover object-[60%_bottom] md:top-0! md:h-full! md:object-bottom" style={{"top":"160px","height":"calc(100% - 160px)"}} src="https://res.cloudinary.com/passionfroot/video/upload/so_0/w_1920,h_1080/q_auto:best/f_auto/website/heroVideo.jpg" alt fetchpriority="high" decoding="async" />
        <video className="absolute inset-0 w-full object-cover object-[60%_bottom] md:top-0! md:h-full! md:object-bottom transition-opacity duration-1000 ease-in-out opacity-0" style={{"top":"160px","height":"calc(100% - 160px)"}} src="https://res.cloudinary.com/passionfroot/video/upload/w_1920,h_1080/q_100/f_webm/website/heroVideo" loop muted playsinline preload="auto">
        </video>
        <div className="absolute inset-x-0 top-0 md:hidden" style={{"height":"320px","background":"#190922","maskImage":"linear-gradient(to bottom, black 0%, transparent 100%)","WebkitMaskImage":"linear-gradient(to bottom, black 0%, transparent 100%)"}}>
        </div>
      </div>
    </div>
  </section>
  )
}
