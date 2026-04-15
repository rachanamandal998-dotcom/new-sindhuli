import { useState } from "react";
import { filters } from "../data/mockData";

import "./FilterChips.css";

const FilterChips = () => {
  const [active, setActive] = useState("All Vendors");

  return (
    <div className="filter-chips">
      {filters.map((f) => (
        <button
          key={f}
          onClick={() => setActive(f)}
          className={`filter-chip ${active === f ? "filter-chip--active btn-gradient" : "filter-chip--inactive"}`}
        >
          {f}
        </button>
      ))}
    </div>
  );
};

export default FilterChips;
