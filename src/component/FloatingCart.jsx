import { ShoppingCart } from "lucide-react";

import "./FloatingCart.css";

const FloatingCart = () => (
  <button className="floating-cart btn-gradient">
    <ShoppingCart size={22} className="floating-cart__icon" />
    <span className="floating-cart__badge">3</span>
  </button>
);

export default FloatingCart;

