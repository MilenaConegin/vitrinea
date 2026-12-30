import Header from "../../components/layout/Header/Header";
import Footer from "../../components/layout/Footer/Footer";
import ProductGrid, {
  type ProductFiltersData,
} from "../../components/products/ProductGrid";
import { useState } from "react";

function Products() {
  const [filters, setFilters] = useState<ProductFiltersData>({
    minPrice: 0,
    maxPrice: 500,
    sort: "lowest",
    categories: [],
    stores: [],
  });

  return (
    <div className="min-h-screen bg-off-white">
      <Header onFiltersChange={setFilters} />

      <main className="mx-auto min-h-[70vh] max-w-[1440px] px-4 py-12 sm:px-8 lg:px-16">
        <h1 className="font-slab text-3xl font-bold text-vinho">
          Todos os produtos
        </h1>

        <p className="mt-3 text-grafite/70">
          Explore nossa seleção de produtos e encontre as melhores ofertas.
        </p>

        <div className="mt-10">
          <ProductGrid filters={filters} />
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default Products;