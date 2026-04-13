import { useState } from "react";
import { filters } from "../data/mockData";

const FilterChips = () => {
  const [active, setActive] = useState("All Vendors");

  return (
    <div className="flex gap-2 overflow-x-auto pb-1 -mx-4 px-4 sm:mx-0 sm:px-0" style={{ scrollbarWidth: "none" }}>
      {filters.map((f) => (
        <button
          key={f}
          onClick={() => setActive(f)}
          className={`shrink-0 rounded-full px-3 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm font-semibold transition-all active:scale-95 ${
            active === f
              ? "bg-primary text-primary-foreground shadow-md"
              : "bg-card border border-border text-foreground hover:bg-accent"
          }`}
        >
          {f}
        </button>
      ))}
    </div>
  );
};

export default FilterChips;
