// DockersNavbar
// Source: https://www.dockers.com/
// Category: navbars
// Style: Language selection modal header, dark text, bold title
// Tailwind-native — copy-paste ready

export function DockersNavbar() {
  return (
    <div className="text-left">
      <button
        type="button"
        className="float-right border-0 bg-transparent p-0 cursor-pointer transition-opacity duration-200 ease-in-out hover:opacity-50 focus:opacity-50 -mt-0.5"
        aria-label="Close modal"
      >
        <svg
          width="32"
          height="32"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#333"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </button>
      <h4 className="text-[#333] text-base font-black leading-5 mb-6">
        CHOOSE YOUR LANGUAGE
      </h4>
    </div>
  )
}