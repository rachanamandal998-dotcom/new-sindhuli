import { vendors } from "../data/mockData";
import VendorCard from "./VendorCard";
import "./VendorCarousel.css";

const VendorCarousel = () => (
  <section>
    <h2 className="vendor-carousel__title">Popular Vendors Near You</h2>
    <div className="vendor-carousel__track">
      {vendors.map((v) => (
        <VendorCard key={v.id} {...v} />
      ))}
    </div>
  </section>
);

export default VendorCarousel;