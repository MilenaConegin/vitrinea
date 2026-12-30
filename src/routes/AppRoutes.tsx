import { Routes, Route } from "react-router";

import Home from "../pages/Home";
import Products from "../pages/Products";

function PlaceholderPage({ title }: { title: string }) {
  return (
    <main className="min-h-screen bg-off-white px-4 py-20 text-center">
      <h1 className="text-3xl font-bold text-vinho">{title}</h1>

      <p className="mt-3 text-grafite/70">
        Esta página estará disponível em breve.
      </p>
    </main>
  );
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      {/* Página de produtos */}
      <Route path="/produtos" element={<Products />} />

      {/* Páginas provisórias */}
      <Route
        path="/favoritos"
        element={<PlaceholderPage title="Meus favoritos" />}
      />

      <Route
        path="/conta"
        element={<PlaceholderPage title="Minha conta" />}
      />

      <Route
        path="/sobre"
        element={<PlaceholderPage title="Sobre a Vitrínea" />}
      />

      <Route
        path="*"
        element={<PlaceholderPage title="Página não encontrada" />}
      />
    </Routes>
  );
}

export default AppRoutes;