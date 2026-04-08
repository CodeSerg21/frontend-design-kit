// CapsulesHeroe
// Source: https://capsules.moyra.co/
// Category: heroes
// Auto-extracted from production site

export function CapsulesHeroe() {
  return (
  <section className="@p-[10] h-svh @mb-[120]" id="hero">
    <div className="h-full w-full @rounded-[60] overflow-hidden relative">
      <img className="object-cover object-center absolute w-full h-full scale-[1.2]" alt="Capsules Hero" srcset="/_ipx/q_80/images/cap1.png 1x, /_ipx/q_80/images/cap1.png 2x" src="/_ipx/q_80/images/cap1.png" />
      <video className="pointer-events-none absolute object-cover hide-in-safari object-center h-full w-full opacity-0 mix-blend-hard-light  scale-[1.75]" preload="metadata" muted playsinline autoplay loop>
        <source src="/video/smoke_final.mp4" type="video/mp4">
        </source>
      </video>
      <div className="absolute w-full h-full flex @p-[30] flex-col justify-between">
        <div>
          {/* SVG icon - 10622 bytes */}
        </div>
      </div>
    </div>
  </section>
  )
}
