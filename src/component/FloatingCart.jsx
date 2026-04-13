import { ShoppingCart } from "lucide-react";

const FloatingCart = () => (
  <button className="fixed bottom-[72px] right-3 z-50 flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-xl transition-transform hover:scale-110 active:scale-95 md:bottom-6 md:right-6">
    <ShoppingCart size={22} />
    <span className="absolute -right-0.5 -top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-foreground text-[10px] font-bold text-background">
      3
    </span>
  </button>
);

export default FloatingCart;
