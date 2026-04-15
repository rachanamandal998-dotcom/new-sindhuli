import { Search } from "lucide-react";
import "./SearchBar.css";

const SearchBar = () => (
  <div className="searchbar">
    <Search className="searchbar__icon" size={18} />
    <input
      type="text"
      placeholder="Search electronics, clothing, gadgets…"
      className="searchbar__input"
    />
  </div>
);

export default SearchBar;
