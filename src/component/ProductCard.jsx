import { Star, ShoppingCart, Heart } from "lucide-react";
import { useState } from "react";

const ProductCard = ({ name, vendor, price, unit, rating, image }) => {
  const [liked, setLiked] = useState(false);

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-border/40 bg-card shadow-sm transition-all duration-300 hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1">
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        <img
          src={image}
          alt={name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

        <button
          onClick={() => setLiked(!liked)}
          className="absolute top-2 left-2 flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full bg-card/80 backdrop-blur-sm shadow-sm transition-all duration-200 hover:scale-110 active:scale-95"
        >
          <Heart
            size={14}
            className={`transition-colors duration-200 ${liked ? "fill-destructive text-destructive" : "text-muted-foreground"}`}
          />
        </button>

        <span className="absolute top-2 right-2 flex items-center gap-1 rounded-full bg-card/80 backdrop-blur-sm px-2 py-0.5 text-[10px] sm:text-xs font-bold text-foreground shadow-sm">
          <Star size={10} className="fill-primary text-primary" />
          {rating}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-1 p-3 sm:p-3.5">
        <span className="w-fit rounded-full bg-accent px-2 py-0.5 text-[9px] sm:text-[10px] font-semibold text-accent-foreground uppercase tracking-wide">
          {vendor}
        </span>

        <h3 className="mt-0.5 text-[13px] sm:text-sm font-bold text-foreground leading-snug line-clamp-2">
          {name}
        </h3>

        <div className="mt-auto flex items-end justify-between pt-2">
          <div className="flex items-baseline gap-1">
            <span className="text-base sm:text-lg font-extrabold text-primary leading-none">
              Rs {price}
            </span>
            <span className="text-[10px] sm:text-xs text-muted-foreground font-medium">
              /{unit}
            </span>
          </div>
        </div>

        <button className="mt-2 flex w-full items-center justify-center gap-1.5 rounded-xl bg-primary px-3 py-2.5 text-[11px] sm:text-xs font-bold text-primary-foreground shadow-md transition-all duration-200 hover:brightness-110 hover:shadow-lg hover:shadow-primary/20 active:scale-[0.97]">
          <ShoppingCart size={14} strokeWidth={2.5} />
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
