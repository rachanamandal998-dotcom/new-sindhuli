import { products } from "../data/mockData";
import ProductCard from "../component/ProductCard";

const ProductGrid = () => (
  <section>
    <h2 className="mb-3 sm:mb-4 text-base sm:text-lg font-bold text-foreground">Explore Market</h2>
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 sm:gap-4">
      {products.map((p) => (
        <ProductCard key={p.id} {...p} />
      ))}
    </div>
  </section>
);

export default ProductGrid;