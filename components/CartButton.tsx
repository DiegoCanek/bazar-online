"use client";

import { useCart } from "@/components/CartContext";

export default function CartButton() {
  const { totalPiezas, setAbierto } = useCart();

  return (
    <button
      type="button"
      onClick={() => setAbierto(true)}
      className="flex items-center gap-2 text-[12px] uppercase tracking-[0.14em] text-carbon transition hover:text-arena"
      aria-label={`Ver pedido (${totalPiezas} piezas)`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-4 w-4"
        aria-hidden="true"
      >
        <circle cx="9" cy="20" r="1.2" />
        <circle cx="17" cy="20" r="1.2" />
        <path d="M2 3h3l2.2 11.2a1 1 0 0 0 1 .8h9.6a1 1 0 0 0 1-.8L20.5 7H6" />
      </svg>
      <span>Pedido</span>
      <span className="inline-flex min-w-5 items-center justify-center rounded-full bg-carbon px-1.5 py-0.5 text-[10px] font-semibold leading-none text-marfil">
        {totalPiezas}
      </span>
    </button>
  );
}
