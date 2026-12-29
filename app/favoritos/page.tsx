import type { Metadata } from "next";
import FavoritosExplorer from "@/components/FavoritosExplorer";
import { getProductos } from "@/lib/productos";

export const metadata: Metadata = {
  title: "Favoritos",
  description:
    "Las piezas que guardaste con el corazón, solo en este dispositivo.",
  robots: { index: false, follow: true },
};

export default async function FavoritosPage() {
  const productos = await getProductos();

  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:py-14">
      <header className="border-b border-arena-oscura pb-8">
        <h1 className="text-3xl font-light tracking-tight text-carbon sm:text-4xl">
          Favoritos
        </h1>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-piedra">
          Tus piezas guardadas. Se conservan únicamente en este navegador,
          como el carrito.
        </p>
      </header>

      <FavoritosExplorer productos={productos} />
    </section>
  );
}
