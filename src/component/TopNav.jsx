import { Home, ShoppingBag, Package, Heart, User, MapPin } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const navLinks = [
  { icon: Home, label: "Home", to: "/" },
  { icon: ShoppingBag, label: "Explore", to: "/explore" },
  { icon: Package, label: "Orders", to: "#" },
  { icon: Heart, label: "Wishlist", to: "#" },
  { icon: User, label: "Profile", to: "#" },
];

const TopNav = () => {
  const { pathname } = useLocation();

  return (
    <header className="hidden md:block sticky top-0 z-50 border-b border-border bg-card/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">
        <Link to="/" className="flex items-center gap-2">
          <span className="text-2xl font-extrabold text-primary">Sindhuli</span>
          <span className="text-2xl font-extrabold text-foreground">Bazar</span>
        </Link>
        <div className="flex items-center gap-1 text-sm text-muted-foreground">
          <MapPin size={14} className="text-primary" />
          <span>Sindhuli, Nepal</span>
        </div>
        <nav className="flex items-center gap-1">
          {navLinks.map((l) => {
            const isActive = l.to === "/" ? pathname === "/" : pathname.startsWith(l.to) && l.to !== "#";
            return (
              <Link
                key={l.label}
                to={l.to}
                className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                  isActive ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-accent hover:text-foreground"
                }`}
              >
                <l.icon size={16} />
                {l.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
};

export default TopNav;
