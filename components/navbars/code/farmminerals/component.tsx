// FarmmineralsNavbar
// Source: https://www.farmminerals.com/promo
// Category: navbars

const crops = [
  { id: "Corn", label: "Corn" },
  { id: "Wheat", label: "Wheat" },
  { id: "Soybeans", label: "Soybeans" },
  { id: "Sunflower", label: "Sunflowers" },
  { id: "Vegetable", label: "Vegetables" },
  { id: "Fruits", label: "Fruits / Orchards" },
  { id: "Cotton", label: "Cotton" },
  { id: "Potatoes", label: "Potatoes" },
  { id: "Rice", label: "Rice" },
  { id: "Other", label: "Other" },
];

export function FarmmineralsNavbar() {
  return (
    <nav className="flex flex-col bg-[#636f3d] py-[1em] px-[1em]">
      <div className="grid grid-cols-2 gap-[1.4em]">
        {crops.map((crop) => (
          <div key={crop.id}>
            <label
              htmlFor={crop.id}
              className="flex items-center justify-start cursor-pointer"
            >
              <input
                type="checkbox"
                name={crop.id}
                id={crop.id}
                className="peer sr-only"
              />
              <div className="w-[1.25em] h-[1.25em] flex-none rounded-[0.13em] border border-white/20 mr-[0.5em] peer-checked:bg-white peer-checked:border-0 peer-focus-visible:ring-1 peer-focus-visible:ring-white/20 transition-colors" />
              <span className="text-[1em] leading-[130%] uppercase text-[#f4ede6] font-normal font-['Aeonik',Arial,sans-serif]">
                {crop.label}
              </span>
            </label>
          </div>
        ))}
      </div>
    </nav>
  );
}
