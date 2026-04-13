import { Home, ShoppingBag, Package, Heart, User } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const tabs = [
  { icon: Home, label: "Home", to: "/" },
  { icon: ShoppingBag, label: "Explore", to: "/explore" },
  { icon: Package, label: "Orders", to: "#" },
  { icon: Heart, label: "Wishlist", to: "#" },
  { icon: User, label: "Profile", to: "#" },
];

const BottomNav = () => {
  const { pathname } = useLocation();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-card/80 backdrop-blur-xl md:hidden">
      <div className="flex items-center justify-around py-2">
        {tabs.map((t) => {
          const isActive = t.to === "/" ? pathname === "/" : pathname.startsWith(t.to) && t.to !== "#";
          return (
            <Link
              key={t.label}
              to={t.to}
              className={`flex flex-col items-center gap-0.5 px-3 py-1 text-[10px] font-semibold transition-colors ${
                isActive ? "text-primary" : "text-muted-foreground"
              }`}
            >
              <t.icon size={22} strokeWidth={isActive ? 2.5 : 1.8} />
              {t.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNav;
