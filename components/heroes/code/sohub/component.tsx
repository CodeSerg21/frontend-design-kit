// SohubHeroe
// Source: https://sohub.digital/
// Category: heroes
// Auto-extracted from production site

export function SohubHeroe() {
  return (
  <section className="home-hero w-screen h-[40vh] lg:h-screen relative">
    <img className="absolute hero-anim-in z-1 right-[5%] lg:right-[20%] xl:right-[31%] w-[26vw] bottom-[8%] lg:bottom-[5%]" style={{"color":"transparent","willChange":"transform"}} alt width="1208" height="1630" decoding="async" srcset="/_next/image?url=%2Fstatic%2Fimages%2FhomeRender.png&w=1920&q=75 1x, /_next/image?url=%2Fstatic%2Fimages%2FhomeRender.png&w=3840&q=75 2x" src="/_next/image?url=%2Fstatic%2Fimages%2FhomeRender.png&w=3840&q=75" />
    <div className="absolute flex flex-col gap-6 bottom-0 lg:bottom-[13%] -right-[13%]">
      <span className="w-[85vw] lg:w-[93vw] block text-sohub-black">
        {/* SVG icon - 2099 bytes */}
      </span>
      <p className="text-2xl lg:text-[3.5rem] hero-anim-in-lines leading-none font-semibold tracking-tighter z-2 text-sohub-black">
        Your story builds
        <br />
        our history.
      </p>
    </div>
  </section>
  )
}
