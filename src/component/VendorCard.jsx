import { Star, Clock, Truck } from "lucide-react";
import "./VendorCard.css";

const VendorCard = ({ name, image, rating, deliveryTime, freeDelivery }) => (
  <div className="vendor-card">
    <div className="vendor-card__image-wrap">
      <img src={image} alt={name} className="vendor-card__image" loading="lazy" />
      {freeDelivery && (
        <span className="vendor-card__free-badge btn-gradient">
          <Truck size={10} /> Free Delivery
        </span>
      )}
    </div>
    <div className="vendor-card__body">
      <h3 className="vendor-card__name">{name}</h3>
      <div className="vendor-card__meta">
        <span className="vendor-card__rating">
          <Star size={10} fill="currentColor" /> {rating}
        </span>
        <span className="vendor-card__time">
          <Clock size={10} /> {deliveryTime}
        </span>
      </div>
    </div>
  </div>
);

export default VendorCard;
