import { useRef } from "react";
import { categories } from "../data/mockData";

const CategoryScroll = () => {
  const ref = useRef(null);

  return (
    <div ref={ref} className="flex gap-2 sm:gap-3 overflow-x-auto pb-1 -mx-4 px-4 sm:mx-0 sm:px-0" style={{ scrollbarWidth: "none" }}>
      {categories.map((cat) => (
        <button
          key={cat.id}
          className="flex shrink-0 items-center gap-1.5 sm:gap-2 rounded-full border border-border bg-card px-3 py-2 sm:px-4 sm:py-2.5 text-xs sm:text-sm font-medium shadow-sm transition-all hover:border-primary hover:bg-accent hover:shadow-md active:scale-95"
        >
          <span className="text-base sm:text-lg">{cat.emoji}</span>
          <span className="whitespace-nowrap">{cat.label}</span>
        </button>
      ))}
    </div>
  );
};

export default CategoryScroll;
