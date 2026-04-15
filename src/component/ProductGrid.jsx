import { products } from "../data/mockData";
import ProductCard from "./ProductCard";


import "./ProductGrid.css";

const ProductGrid = () => (
  <section>
    <h2 className="product-grid__title">Explore Market</h2>
    <div className="product-grid__grid">
      {products.map((p) => (
        <ProductCard key={p.id} {...p} />
      ))}
    </div>
  </section>
);

export default ProductGrid;
