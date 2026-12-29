"use client";

import { useCart } from "@/context/CartContext";

export default function CartCounter() {
  const { cart } = useCart();

  return (
    <div className="relative flex items-center gap-2 text-[12px] uppercase tracking-[0.14em] text-carbon transition hover:text-piedra">
      <span>Carrito</span>
      <span className="bg-carbon text-white text-[10px] rounded-full px-1.5 py-0.5">
        {cart.length}
      </span>
    </div>
  );
}
