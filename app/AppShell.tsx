"use client";

import AvisoCompraWhatsApp from "@/components/AvisoCompraWhatsApp";
import CartSidebar from "@/components/CartSidebar";
import { useCartOverlay } from "@/context/CartOverlayContext";

export default function AppShell({ children }: { children: React.ReactNode }) {
  const { isOpen, closeSidebar } = useCartOverlay();

  return (
    <div className="flex min-h-dvh flex-col">
      <div
        className={`flex min-h-dvh flex-1 flex-col transition-[margin-right] duration-300 ease-in-out ${
          isOpen ? "lg:mr-[min(28rem,40vw)]" : ""
        }`}
      >
        {children}
      </div>
      <CartSidebar isOpen={isOpen} onClose={closeSidebar} />
      <AvisoCompraWhatsApp />
    </div>
  );
}
