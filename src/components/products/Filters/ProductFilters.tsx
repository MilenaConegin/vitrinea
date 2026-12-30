
import { useState } from "react";
import { X } from "lucide-react";

interface ProductFiltersProps {
  onClose: () => void;
  onApply: (filters: {
    minPrice: number;
    maxPrice: number;
    sort: string;
    categories: string[];
    stores: string[];
  }) => void;
}

const categories = [
  "Eletrônicos",
  "Casa e decoração",
  "Moda",
  "Beleza",
  "Esportes",
];

const stores = ["Amazon", "Mercado Livre", "Shopee"];

const priceRanges = [50, 100, 200, 500];

function ProductFilters({ onClose, onApply }: ProductFiltersProps) {
  const [minPrice, setMinPrice] = useState("0");
  const [maxPrice, setMaxPrice] = useState("500");
  const [sort, setSort] = useState("lowest");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedStores, setSelectedStores] = useState<string[]>([]);
  const [error, setError] = useState("");

  function toggleSelection(
    value: string,
    selected: string[],
    setSelected: (values: string[]) => void
  ) {
    setSelected(
      selected.includes(value)
        ? selected.filter((item) => item !== value)
        : [...selected, value]
    );
  }

  function handleApply() {
    const min = Number(minPrice);
    const max = Number(maxPrice);

    if (minPrice.trim() === "" || maxPrice.trim() === "") {
      setError("Preencha os dois campos de preço.");
      return;
    }

    if (!Number.isFinite(min) || !Number.isFinite(max) || min < 0 || max < 0) {
      setError("Informe valores de preço válidos.");
      return;
    }

    if (min > max) {
      setError("O preço mínimo não pode ser maior que o máximo.");
      return;
    }

    setError("");

    onApply({
      minPrice: min,
      maxPrice: max,
      sort,
      categories: selectedCategories,
      stores: selectedStores,
    });

    onClose();
  }

  return (
    <div className="absolute right-0 top-full z-50 mt-3 max-h-[80vh] w-[min(420px,calc(100vw-2rem))] overflow-y-auto rounded-xl border border-areia bg-off-white p-5 shadow-xl sm:p-6">

      {/* Cabeçalho */}
      <div className="mb-5 flex items-start justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-grafite">
            Encontre o produto ideal
          </h2>

          <p className="mt-1 text-sm text-grafite/70">
            Filtre os produtos de acordo com seu orçamento e suas preferências.
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar filtros"
          className="shrink-0 rounded-md p-1 text-grafite transition hover:bg-areia"
        >
          <X size={20} />
        </button>
      </div>

      {/* Faixa de preço */}
      <section className="mb-6">
        <h3 className="mb-3 font-semibold text-grafite">
          Faixa de preço
        </h3>

        <div className="grid grid-cols-2 gap-3">
          <label className="text-sm text-grafite/70">
            Preço mínimo
            <input
              type="number"
              min="0"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
              className="mt-1 w-full rounded-lg border border-areia bg-white p-2 text-grafite outline-none focus:border-vinho"
            />
          </label>

          <label className="text-sm text-grafite/70">
            Preço máximo
            <input
              type="number"
              min="0"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              className="mt-1 w-full rounded-lg border border-areia bg-white p-2 text-grafite outline-none focus:border-vinho"
            />
          </label>
        </div>

        <p className="mb-2 mt-4 text-sm text-grafite/70">
          Faixas sugeridas
        </p>

        <div className="flex flex-wrap gap-2">
          {priceRanges.map((price) => {
            const isSelected =
              minPrice === "0" && maxPrice === String(price);

            return (
              <button
                key={price}
                type="button"
                onClick={() => {
                  setMinPrice("0");
                  setMaxPrice(String(price));
                  setError("");
                }}
                className={`rounded-full border px-3 py-2 text-xs transition ${
                  isSelected
                    ? "border-vinho bg-vinho text-white"
                    : "border-areia text-vinho hover:bg-vinho hover:text-white"
                }`}
              >
                Até R$ {price}
              </button>
            );
          })}
        </div>

        {error && (
          <p role="alert" className="mt-3 text-sm text-red-700">
            {error}
          </p>
        )}
      </section>

      {/* Ordenação */}
      <section className="mb-6">
        <h3 className="mb-3 font-semibold text-grafite">
          Ordenar por
        </h3>

        <div className="space-y-2">
          {[
            { value: "lowest", label: "Menor preço" },
            { value: "highest", label: "Maior preço" },
            { value: "popular", label: "Mais populares" },
            { value: "rating", label: "Melhor avaliação" },
          ].map((option) => (
            <label
              key={option.value}
              className="flex cursor-pointer items-center gap-2 text-sm text-grafite"
            >
              <input
                type="radio"
                name="sort"
                value={option.value}
                checked={sort === option.value}
                onChange={(e) => setSort(e.target.value)}
                className="accent-[#773D48]"
              />
              {option.label}
            </label>
          ))}
        </div>
      </section>

      {/* Categorias */}
      <section className="mb-6">
        <h3 className="mb-3 font-semibold text-grafite">
          Categorias
        </h3>

        <div className="grid grid-cols-2 gap-3">
          {categories.map((category) => (
            <label
              key={category}
              className="flex cursor-pointer items-center gap-2 text-sm text-grafite"
            >
              <input
                type="checkbox"
                checked={selectedCategories.includes(category)}
                onChange={() =>
                  toggleSelection(
                    category,
                    selectedCategories,
                    setSelectedCategories
                  )
                }
                className="accent-[#773D48]"
              />
              {category}
            </label>
          ))}
        </div>
      </section>

      {/* Lojas */}
      <section className="mb-6">
        <h3 className="mb-3 font-semibold text-grafite">
          Lojas
        </h3>

        <div className="space-y-2">
          {stores.map((store) => (
            <label
              key={store}
              className="flex cursor-pointer items-center gap-2 text-sm text-grafite"
            >
              <input
                type="checkbox"
                checked={selectedStores.includes(store)}
                onChange={() =>
                  toggleSelection(
                    store,
                    selectedStores,
                    setSelectedStores
                  )
                }
                className="accent-[#773D48]"
              />
              {store}
            </label>
          ))}
        </div>
      </section>

      {/* Aplicar */}
      <button
        type="button"
        onClick={handleApply}
        className="w-full rounded-lg bg-vinho px-4 py-3 font-semibold text-white transition hover:bg-[#63313B]"
      >
        Aplicar filtros
      </button>
    </div>
  );
}

export default ProductFilters;
