"use client";

import { CartProvider } from "@/context/CartContext";
import { CartOverlayProvider } from "@/context/CartOverlayContext";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <CartOverlayProvider>
      <CartProvider>
        {children}
      </CartProvider>
    </CartOverlayProvider>
  );
}
