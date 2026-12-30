
import { useState } from "react";
import { Search, SlidersHorizontal, Heart, UserRound } from "lucide-react";
import { Link } from "react-router";

import ProductFilters from "../../products/Filters/ProductFilters";
import type { ProductFiltersData } from "../../products/ProductGrid";

interface HeaderProps {
  onFiltersChange: (filters: ProductFiltersData) => void;
}

function Header({ onFiltersChange }: HeaderProps) {
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  function handleApplyFilters(filters: ProductFiltersData) {
    onFiltersChange(filters);
  }

  return (
    <header className="relative z-50 border-b border-areia bg-off-white">
      <div className="mx-auto flex max-w-[1440px] items-center gap-6 px-4 py-4 lg:px-8">

        {/* Logo */}
        <Link
          to="/"
          className="shrink-0 font-slab text-xl font-bold tracking-wide text-vinho"
        >
          VITRÍNEA
        </Link>

        {/* Navegação */}
        <nav className="hidden items-center gap-6 md:flex">
          <Link to="/" className="text-sm text-grafite hover:text-vinho">
            Início
          </Link>

          <Link to="/produtos" className="text-sm text-grafite hover:text-vinho">
            Produtos
          </Link>

          <Link to="/sobre" className="text-sm text-grafite hover:text-vinho">
            Sobre
          </Link>
        </nav>

        {/* Pesquisa e filtros */}
        <div className="ml-auto flex min-w-0 flex-1 items-center justify-end gap-2">
          <div className="flex w-full max-w-xl items-center rounded-lg border border-areia bg-white px-3">
            <Search size={19} className="shrink-0 text-grafite/60" />

            <input
              type="search"
              placeholder="O que você está procurando?"
              className="w-full min-w-0 bg-transparent px-3 py-3 text-sm text-grafite outline-none"
            />
          </div>

          {/* Filtros */}
          <div className="relative shrink-0">
            <button
              type="button"
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              aria-label="Abrir filtros"
              aria-expanded={isFilterOpen}
              className={`flex h-11 items-center justify-center rounded-lg border px-3 transition ${
                isFilterOpen
                  ? "border-vinho bg-vinho text-white"
                  : "border-areia bg-white text-vinho hover:bg-areia"
              }`}
            >
              <SlidersHorizontal size={20} />
            </button>

            {isFilterOpen && (
              <ProductFilters
                onClose={() => setIsFilterOpen(false)}
                onApply={handleApplyFilters}
              />
            )}
          </div>
        </div>

        {/* Favoritos e conta */}
        <div className="hidden items-center gap-4 sm:flex">
          <Link
            to="/favoritos"
            aria-label="Favoritos"
            className="text-vinho hover:text-dourado"
          >
            <Heart size={21} />
          </Link>

          <Link
            to="/conta"
            aria-label="Minha conta"
            className="text-vinho hover:text-dourado"
          >
            <UserRound size={21} />
          </Link>
        </div>
      </div>
    </header>
  );
}

export default Header;
