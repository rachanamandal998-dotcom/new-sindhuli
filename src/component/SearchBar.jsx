import { Search } from "lucide-react";

const SearchBar = () => (
  <div className="relative">
    <Search className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
    <input
      type="text"
      placeholder="Search electronics, clothing, gadgets…"
      className="w-full rounded-xl sm:rounded-2xl border border-border bg-card py-3 sm:py-4 pl-10 sm:pl-12 pr-4 text-sm shadow-sm outline-none transition-shadow placeholder:text-muted-foreground focus:ring-2 focus:ring-primary/30 focus:shadow-md"
    />
  </div>
);

export default SearchBar;
