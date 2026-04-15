import { useRef } from "react";
import { categories } from "../data/mockData";

import "./CategoryScroll.css";

const CategoryScroll = () => {
  const ref = useRef(null);

  return (
    <div ref={ref} className="category-scroll">
      {categories.map((cat) => (
        <button key={cat.id} className="category-scroll__chip">
          <span className="category-scroll__emoji">{cat.emoji}</span>
          <span>{cat.label}</span>
        </button>
      ))}
    </div>
  );
};

export default CategoryScroll;
