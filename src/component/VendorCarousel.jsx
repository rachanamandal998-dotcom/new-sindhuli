import { vendors } from "../data/mockData";
import VendorCard from "../component/ProductCard";

const VendorCarousel = () => (
  <section>
    <h2 className="mb-3 sm:mb-4 text-base sm:text-lg font-bold text-foreground">Popular Vendors Near You</h2>
    <div className="flex gap-3 sm:gap-4 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0" style={{ scrollbarWidth: "none" }}>
      {vendors.map((v) => (
        <VendorCard key={v.id} {...v} />
      ))}
    </div>
  </section>
);

export default VendorCarousel;