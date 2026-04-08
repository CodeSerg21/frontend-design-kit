// PolliniHero
// Source: https://www.pollini.com/
// Category: heroes
// Style: Full-bleed image with overlay text + arrow icon, luxury fashion splash
// Tailwind-native — copy-paste ready

export function PolliniHero() {
  return (
    <a
      href="/donna"
      className="group relative block w-full overflow-hidden"
    >
      <img
        src="https://www.pollini.com/img/homes/index/splashpe2.jpg"
        alt="Donna collection"
        className="w-full h-[60vh] md:h-[85vh] object-cover object-center transition-transform duration-700 group-hover:scale-[1.02]"
      />
      <h2 className="absolute bottom-8 left-8 md:bottom-12 md:left-12 flex items-center gap-3 text-white text-lg md:text-2xl font-light uppercase tracking-widest">
        <svg
          width="52"
          height="23"
          viewBox="0 0 52 23"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="transition-transform duration-500 group-hover:translate-x-1"
        >
          <path
            d="M40.1439 22.1199L40.1699 21.7567C40.3255 17.9689 42.2454 14.4666 45.2548 12.2873H0.113281V10.2119H45.3586C44.0614 9.25195 42.9199 8.0845 42.0638 6.73544C40.9741 4.89346 40.2996 2.81799 40.118 0.690628L40.0661 0.223647L41.934 0.119873L41.96 0.534967C42.1675 3.05148 43.2312 5.46421 44.9694 7.33214C46.7595 9.0444 49.0944 10.0821 51.585 10.2378H52.0001V12.0798L51.585 12.1057C46.4222 12.3392 42.2194 16.568 42.0378 21.7567V22.0939"
            fill="#FFFFFF"
          />
        </svg>
        Donna
      </h2>
    </a>
  )
}
