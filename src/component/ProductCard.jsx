import { Star, ShoppingCart, Heart } from "lucide-react";
import { useState } from "react";
import "./ProductCard.css";

const ProductCard = ({ name, vendor, price, unit, rating, image }) => {
  const [liked, setLiked] = useState(false);

  return (
    <div className="product-card">
      <div className="product-card__image-wrap">
        <img src={image} alt={name} className="product-card__image" loading="lazy" />
        <div className="product-card__overlay" />

        <button onClick={() => setLiked(!liked)} className="product-card__wishlist">
          <Heart
            size={14}
            className={`product-card__wishlist-icon ${liked ? "product-card__wishlist-icon--liked" : "product-card__wishlist-icon--default"}`}
          />
        </button>

        <span className="product-card__rating">
          <Star size={10} className="product-card__rating-star" />
          {rating}
        </span>
      </div>

      <div className="product-card__body">
        <span className="product-card__vendor">{vendor}</span>
        <h3 className="product-card__name">{name}</h3>

        <div className="product-card__price-row">
          <div style={{ display: "flex", alignItems: "baseline", gap: "0.25rem" }}>
            <span className="product-card__price">Rs {price}</span>
            <span className="product-card__unit">/{unit}</span>
          </div>
        </div>

        <button className="product-card__add-btn">
          <ShoppingCart size={14} strokeWidth={2.5} />
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
