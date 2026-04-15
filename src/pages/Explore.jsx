


import VendorCarousel from "../component/VendorCarousel";
import ProductGrid from "../component/ProductGrid";
import BottomNav from "../component/BottomNav";
import FloatingCart from "../component/FloatingCart";
import TopNav from "../component/TopNav";
import HeroSection from "../component/HeroSection";
import FilterChips from "../component/FilterChips";
import "./Explore.css";

const Explore = () => (
  <div className="explore">
    <TopNav />
    <HeroSection />

    <main className="explore__main">
      <FilterChips />
      <VendorCarousel />
      <ProductGrid />
    </main>

    <BottomNav />
    <FloatingCart />
  </div>
);

export default Explore;