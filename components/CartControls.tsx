"use client";

import { useCart } from "@/context/CartContext";
import { useCartOverlay } from "@/context/CartOverlayContext";

export default function CartControls() {
  const { cart } = useCart();
  const { isOpen, toggleSidebar } = useCartOverlay();
  const itemCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <button
      type="button"
      onClick={toggleSidebar}
      aria-expanded={isOpen}
      aria-label={`${isOpen ? "Cerrar" : "Abrir"} carrito, ${itemCount} productos`}
      className="inline-flex h-9 shrink-0 items-center gap-1.5 border border-arena-oscura px-2.5 text-carbon transition hover:border-carbon"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5"
        aria-hidden="true"
      >
        <path d="M5 8h14l-1.1 12.1a1 1 0 0 1-1 .9H7.1a1 1 0 0 1-1-.9L5 8Z" />
        <path d="M9 10V6a3 3 0 0 1 6 0v4" />
      </svg>
      <span
        aria-hidden="true"
        className="min-w-4 text-center text-[12px] font-semibold leading-none tabular-nums"
      >
        {itemCount}
      </span>
      <span className="sr-only">Carrito</span>
    </button>
  );
}
