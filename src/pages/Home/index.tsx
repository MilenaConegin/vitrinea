
import { useState } from "react";

import Header from "../../components/layout/Header/Header";
import Footer from "../../components/layout/Footer/Footer";
import Hero from "../components/Hero";

import Categories from "../../components/products/Categories/Categories";
import ProductGrid, {
  type ProductFiltersData,
} from "../../components/products/ProductGrid";

function Home() {
  const [filters, setFilters] = useState<ProductFiltersData>({
    minPrice: 0,
    maxPrice: 500,
    sort: "lowest",
    categories: [],
    stores: [],
  });

  return (
    <div className="min-h-screen bg-off-white">

      {/* Cabeçalho */}
      <Header onFiltersChange={setFilters} />

      <main>
        {/* Banner principal - mantido */}
        <Hero />

        {/* Categorias */}
        <section className="px-4 py-16 sm:px-8 lg:px-16">
          <div className="mx-auto max-w-[1440px]">
            <h2 className="text-2xl font-bold text-grafite sm:text-h2">
              Explore por categorias
            </h2>

            <p className="mt-2 text-grafite/70">
              Encontre produtos de acordo com seus interesses.
            </p>

            <div className="mt-8">
              <Categories />
            </div>
          </div>
        </section>

        {/* Produtos por faixa de preço */}
        <section className="bg-areia px-4 py-16 sm:px-8 lg:px-16">
          <div className="mx-auto max-w-[1440px]">
            <h2 className="text-2xl font-bold text-grafite sm:text-h2">
              Encontre produtos pelo seu orçamento
            </h2>

            <p className="mt-2 text-grafite/70">
              Boas escolhas também cabem no seu bolso.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[50, 100, 200, 500].map((price) => (
                <button
                  key={price}
                  type="button"
                  onClick={() =>
                    setFilters((previous) => ({
                      ...previous,
                      minPrice: 0,
                      maxPrice: price,
                    }))
                  }
                  className={`rounded-lg p-5 text-center font-semibold transition ${
                    filters.maxPrice === price && filters.minPrice === 0
                      ? "bg-vinho text-white"
                      : "bg-off-white text-vinho hover:bg-vinho hover:text-white"
                  }`}
                >
                  Até R$ {price}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Produtos em destaque */}
        <ProductGrid filters={filters} />
      </main>

      {/* Rodapé */}
      <Footer />

    </div>
  );
}

export default Home;
