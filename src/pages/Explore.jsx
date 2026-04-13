


import VendorCarousel from "../component/VendorCarousel";
import ProductGrid from "../component/ProductGrid";
import BottomNav from "../component/BottomNav";
import FloatingCart from "../component/FloatingCart";
import TopNav from "../component/TopNav";
import HeroSection from "../component/HeroSection";
import FilterChips from "../component/FilterChips";

const Explore = () => (
  <div className="min-h-screen bg-background pb-20 md:pb-8">
    <TopNav />
    <HeroSection />

    <main className="mx-auto max-w-7xl space-y-4 sm:space-y-6 px-4 md:px-6 py-5 sm:py-6">
      <FilterChips />
      <VendorCarousel />
      <ProductGrid />
    </main>

    <BottomNav />
    <FloatingCart />
  </div>
);

export default Explore;
