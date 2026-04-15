import { Home, ShoppingBag, Package, Heart, User } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import "./BottomNav.css";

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
    <nav className="bottomnav">
      <div className="bottomnav__inner">
        {tabs.map((t) => {
          const isActive = t.to === "/" ? pathname === "/" : pathname.startsWith(t.to) && t.to !== "#";
          return (
            <Link
              key={t.label}
              to={t.to}
              className={`bottomnav__tab ${isActive ? "bottomnav__tab--active" : ""}`}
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
