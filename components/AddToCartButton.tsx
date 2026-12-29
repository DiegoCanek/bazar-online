"use client";

import { useState } from "react";
import { useCart } from "@/components/CartContext";
import type { Producto } from "@/lib/tipos";

type Props = {
  producto: Producto;
};

export default function AddToCartButton({ producto }: Props) {
  const { agregar, setAbierto } = useCart();
  const [agregado, setAgregado] = useState(false);

  function manejarClick() {
    agregar(producto);
    setAgregado(true);
    setAbierto(true);
    setTimeout(() => setAgregado(false), 1500);
  }

  return (
    <button
      type="button"
      onClick={manejarClick}
      className="inline-flex items-center justify-center bg-carbon px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-marfil transition hover:bg-piedra"
    >
      {agregado ? "Agregado al pedido" : "Agregar al pedido"}
    </button>
  );
}
