"use client";

import Link from "next/link";
import { useFavoritos } from "@/components/FavoritoButton";
import ProductGrid from "@/components/ProductGrid";
import type { Producto } from "@/lib/tipos";

export default function FavoritosExplorer({ productos }: { productos: Producto[] }) {
  const { ids, cargado } = useFavoritos();
  const favoritos = productos.filter((producto) => ids.includes(producto.id));

  if (!cargado) {
    return (
      <p className="mt-10 text-sm text-piedra" aria-live="polite">
        Cargando tus favoritos…
      </p>
    );
  }

  if (favoritos.length === 0) {
    return (
      <div className="mt-10 flex flex-col items-center gap-4 border border-dashed border-arena-oscura px-6 py-16 text-center">
        <p className="text-lg font-medium text-carbon">
          Todavía no tienes favoritos.
        </p>
        <p className="max-w-sm text-sm leading-relaxed text-piedra">
          Toca el corazón en cualquier pieza y quedará guardada aquí, en este
          dispositivo, para que vuelvas a ella cuando quieras.
        </p>
        <Link
          href="/catalogo"
          className="mt-2 bg-carbon px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-marfil transition hover:bg-piedra"
        >
          Explorar el catálogo
        </Link>
      </div>
    );
  }

  return (
    <>
      <p className="mt-3 text-sm text-piedra">
        {favoritos.length}{" "}
        {favoritos.length === 1 ? "pieza guardada" : "piezas guardadas"}
      </p>
      <div className="mt-8">
        <ProductGrid productos={favoritos} />
      </div>
    </>
  );
}
