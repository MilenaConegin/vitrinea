
import { useMemo } from "react";
import { Star, ExternalLink } from "lucide-react";

export interface ProductFiltersData {
  minPrice: number;
  maxPrice: number;
  sort: string;
  categories: string[];
  stores: string[];
}

interface ProductGridProps {
  filters: ProductFiltersData;
}

interface Product {
  id: number;
  name: string;
  category: string;
  store: string;
  price: number;
  rating: number;
  popularity: number;
  image: string;
  offerUrl: string;
}

const products: Product[] = [
  {
    id: 1,
    name: "Fone Bluetooth sem fio",
    category: "Eletrônicos",
    store: "Amazon",
    price: 149.90,
    rating: 4.8,
    popularity: 95,
    image: "https://placehold.co/400x400?text=Fone",
    offerUrl: "#",
  },
  {
    id: 2,
    name: "Luminária decorativa",
    category: "Casa e decoração",
    store: "Shopee",
    price: 49.90,
    rating: 4.5,
    popularity: 80,
    image: "https://placehold.co/400x400?text=Luminaria",
    offerUrl: "#",
  },
  {
    id: 3,
    name: "Tênis casual feminino",
    category: "Moda",
    store: "Mercado Livre",
    price: 199.90,
    rating: 4.9,
    popularity: 98,
    image: "https://placehold.co/400x400?text=Tenis",
    offerUrl: "#",
  },
  {
    id: 4,
    name: "Kit de cuidados pessoais",
    category: "Beleza",
    store: "Amazon",
    price: 89.90,
    rating: 4.6,
    popularity: 85,
    image: "https://placehold.co/400x400?text=Beleza",
    offerUrl: "#",
  },
  {
    id: 5,
    name: "Garrafa térmica",
    category: "Esportes",
    store: "Shopee",
    price: 39.90,
    rating: 4.7,
    popularity: 90,
    image: "https://placehold.co/400x400?text=Garrafa",
    offerUrl: "#",
  },
  {
    id: 6,
    name: "Teclado mecânico",
    category: "Eletrônicos",
    store: "Mercado Livre",
    price: 249.90,
    rating: 4.9,
    popularity: 99,
    image: "https://placehold.co/400x400?text=Teclado",
    offerUrl: "#",
  },
];

function ProductGrid({ filters }: ProductGridProps) {
  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      const matchesPrice =
        product.price >= filters.minPrice &&
        product.price <= filters.maxPrice;

      const matchesCategory =
        filters.categories.length === 0 ||
        filters.categories.includes(product.category);

      const matchesStore =
        filters.stores.length === 0 ||
        filters.stores.includes(product.store);

      return matchesPrice && matchesCategory && matchesStore;
    });

    switch (filters.sort) {
      case "lowest":
        result.sort((a, b) => a.price - b.price);
        break;

      case "highest":
        result.sort((a, b) => b.price - a.price);
        break;

      case "popular":
        result.sort((a, b) => b.popularity - a.popularity);
        break;

      case "rating":
        result.sort((a, b) => b.rating - a.rating);
        break;
    }

    return result;
  }, [filters]);

  return (
    <section className="bg-off-white px-4 py-12 sm:px-8 lg:px-16">
      <div className="mx-auto max-w-[1440px]">

        <div className="mb-8">
          <span className="text-sm font-semibold uppercase tracking-widest text-vinho">
            Nossa seleção
          </span>

          <h2 className="mt-2 text-2xl font-bold text-grafite sm:text-3xl">
            Produtos em destaque
          </h2>

          <p className="mt-2 text-sm text-grafite/70">
            Encontramos {filteredProducts.length} produtos para você.
          </p>
        </div>

        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {filteredProducts.map((product) => (
              <article
                key={product.id}
                className="overflow-hidden rounded-xl border border-areia bg-white transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="aspect-square overflow-hidden bg-areia">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="p-4">
                  <span className="text-xs text-vinho">
                    {product.category}
                  </span>

                  <h3 className="mt-2 min-h-10 text-sm font-semibold text-grafite">
                    {product.name}
                  </h3>

                  <div className="mt-2 flex items-center gap-1 text-xs text-grafite/70">
                    <Star size={14} className="fill-[#B99B78] text-[#B99B78]" />
                    {product.rating.toFixed(1)}
                  </div>

                  <p className="mt-3 text-lg font-bold text-vinho">
                    {product.price.toLocaleString("pt-BR", {
                      style: "currency",
                      currency: "BRL",
                    })}
                  </p>

                  <p className="mt-1 text-xs text-grafite/60">
                    Disponível em {product.store}
                  </p>

                  <a
                    href={product.offerUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 flex items-center justify-center gap-2 rounded-lg bg-vinho px-3 py-2 text-sm font-semibold text-white transition hover:bg-[#63313B]"
                  >
                    Conferir oferta
                    <ExternalLink size={15} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-areia bg-white px-4 py-12 text-center">
            <h3 className="font-semibold text-grafite">
              Nenhum produto encontrado
            </h3>

            <p className="mt-2 text-sm text-grafite/70">
              Experimente alterar os filtros para encontrar outros produtos.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

export default ProductGrid;
