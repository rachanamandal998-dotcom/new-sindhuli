import { Star, Clock, Truck } from "lucide-react";

const VendorCard = ({ name, image, rating, deliveryTime, freeDelivery }) => (
  <div className="group w-[160px] sm:w-[220px] shrink-0 cursor-pointer overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all hover:shadow-lg hover:-translate-y-1">
    <div className="relative h-24 sm:h-32 overflow-hidden">
      <img src={image} alt={name} className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" loading="lazy" />
      {freeDelivery && (
        <span className="absolute bottom-1.5 left-1.5 sm:bottom-2 sm:left-2 flex items-center gap-1 rounded-full bg-primary px-2 py-0.5 sm:px-2.5 sm:py-1 text-[10px] sm:text-xs font-semibold text-primary-foreground shadow">
          <Truck size={10} className="sm:w-3 sm:h-3" /> Free Delivery
        </span>
      )}
    </div>
    <div className="p-2 sm:p-3">
      <h3 className="text-sm sm:text-base font-bold text-foreground truncate">{name}</h3>
      <div className="mt-0.5 sm:mt-1 flex items-center gap-2 sm:gap-3 text-[10px] sm:text-xs text-muted-foreground">
        <span className="flex items-center gap-0.5 font-semibold text-primary">
          <Star size={10} fill="currentColor" /> {rating}
        </span>
        <span className="flex items-center gap-0.5">
          <Clock size={10} /> {deliveryTime}
        </span>
      </div>
    </div>
  </div>
);

export default VendorCard;
