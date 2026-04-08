// OpalHeroe
// Source: https://opalcamera.com/
// Category: heroes
// Auto-extracted from production site

export function OpalHeroe() {
  return (
  <section>
    <div className="relative aspect-[376/767] md:aspect-[752/1256] lg:aspect-[1024/1407] xl:aspect-[1408/1408] 2xl:aspect-[1648/1408] 3xl:aspect-[2160/1408]">
      <picture className="block">
        <source media="(min-width: 1888px)" srcset="/_next/static/media/hero-3xl.49bfae7b.webp">
        </source>
        <source media="(min-width: 1648px)" srcset="/_next/static/media/hero-2xl.f89e277b.webp">
        </source>
        <source media="(min-width: 1408px)" srcset="/_next/static/media/hero-xl.95c8811e.webp">
        </source>
        <source media="(min-width: 1000px)" srcset="/_next/static/media/hero-lg.dcd66cbe.webp">
        </source>
        <source media="(min-width: 700px)" srcset="/_next/static/media/hero-md.070cfeef.webp">
        </source>
        <source media="(min-width: 384px)" srcset="/_next/static/media/hero-sm.06ae5b63.webp">
        </source>
        <source srcset="/_next/static/media/hero-sm.06ae5b63.webp">
        </source>
        <img className="object-cover ease-o6 spread" src="/_next/static/media/hero-sm.06ae5b63.webp" alt="opal c1 camera" />
      </picture>
      <div className="absolute left-0 top-0 h-full w-full">
        <div className="mx-auto h-full max-w-[1648px] grid-cols-12 gap-x-4 px-4 lg:grid">
          <div className="col-span-10 col-start-2">
            <div className="pt-[157px] text-center md:pt-[170px] lg:pt-[275px] lg:text-left xl:pt-[315px] 2xl:pt-[468px] ">
              <audio className="hidden" loop src="/beats.mp3">
              </audio>
              <p className="hero-title 4xl:text-[48px] 4xl:leading-[52px] pb-2.5 pb-[22px] text-[24px] font-400 leading-[32px] tracking-common text-white md:text-[32px] md:font-300 md:leading-[40px] lg:text-left xl:text-[40px] xl:leading-[48px]">
                <span className="y-w block">
                </span>
                <span className="y-w block">
                </span>
              </p>
              <a className="hero-button mt-[15px] inline-flex h-[40px] items-center justify-center rounded-full bg-opal-yellow-digital px-5 pt-[3px] text-[16px] font-400 opacity-0 lg:pt-0" href="/opal-tadpole">
                Available now for $
                99
                .
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  )
}
