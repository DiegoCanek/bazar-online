"use client";

import { useEffect, useState } from "react";
import ProductGrid from "@/components/ProductGrid";
import type { Producto } from "@/lib/tipos";
import { leerVistos } from "@/lib/vistos";

export default function VistosRecientemente({
  productos,
}: {
  productos: Producto[];
}) {
  const [ids, setIds] = useState<string[]>([]);

  useEffect(() => {
    let activo = true;
    const leer = () => {
      if (activo) setIds(leerVistos());
    };
    queueMicrotask(leer);
    window.addEventListener("storage", leer);
    return () => {
      activo = false;
      window.removeEventListener("storage", leer);
    };
  }, []);

  const porId = new Map(productos.map((producto) => [producto.id, producto]));
  const vistos = ids
    .map((id) => porId.get(id))
    .filter((producto): producto is Producto => Boolean(producto))
    .slice(0, 8);

  if (vistos.length === 0) return null;

  return (
    <section className="border-t border-arena-oscura bg-arena/40">
      <div className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
        <h2 className="text-3xl font-light tracking-tight text-carbon sm:text-4xl">
          Vistos recientemente
        </h2>
        <div className="mt-8">
          <ProductGrid productos={vistos} />
        </div>
      </div>
    </section>
  );
}
