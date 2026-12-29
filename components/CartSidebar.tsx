"use client";

import { useEffect, useMemo } from "react";
import Link from "next/link";
import ListaCarrito from "@/components/ListaCarrito";
import { avisoEnvioGratis } from "@/lib/config";
import { precio } from "@/lib/formato";
import { useCart } from "@/context/CartContext";

type Props = {
  isOpen: boolean;
  onClose: () => void;
};

/** Vista rápida del carrito; el formulario de entrega vive en /carrito. */
export default function CartSidebar({ isOpen, onClose }: Props) {
  const { cart, totalPrice, updateQuantity, removeFromCart } = useCart();
  const itemCount = cart.reduce((total, item) => total + item.quantity, 0);
  const avisoEnvio = useMemo(
    () => avisoEnvioGratis(totalPrice),
    [totalPrice],
  );

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    const mobileViewport = window.matchMedia("(max-width: 1023px)");
    const updateScrollLock = () => {
      document.body.style.overflow = mobileViewport.matches ? "hidden" : "";
    };

    updateScrollLock();
    window.addEventListener("keydown", handleKeyDown);
    mobileViewport.addEventListener("change", updateScrollLock);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
      mobileViewport.removeEventListener("change", updateScrollLock);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <>
      <button
        type="button"
        aria-label="Cerrar carrito"
        className="fixed inset-0 z-[60] cursor-default bg-black/30 backdrop-blur-sm lg:hidden"
        onClick={onClose}
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
        className="fixed inset-y-0 right-0 z-[70] flex h-dvh w-full max-w-md flex-col border-l border-arena-oscura bg-marfil shadow-2xl lg:w-[min(28rem,40vw)] lg:max-w-none"
      >
        <header className="flex items-center justify-between border-b border-arena-oscura px-5 py-5 sm:px-7">
          <h2 id="cart-title" className="text-xl font-semibold text-carbon">
            Carrito
            <span className="ml-2 text-sm font-normal text-piedra">
              ({itemCount})
            </span>
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar carrito"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-arena-oscura text-carbon transition hover:bg-arena focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-carbon"
          >
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-4 w-4">
              <path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.6" />
            </svg>
          </button>
        </header>

        <div className="min-h-0 flex-1 overflow-y-auto px-5 py-2 sm:px-7">
          {cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center px-6 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-arena">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                  className="h-7 w-7 text-piedra"
                >
                  <path
                    d="M5 8h14l1 12H4L5 8Zm4 0V6a3 3 0 0 1 6 0v2"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <h3 className="mt-5 text-base font-medium text-carbon">
                Tu carrito está vacío
              </h3>
              <p className="mt-2 max-w-xs text-sm leading-6 text-piedra">
                Explora el catálogo y agrega tus favoritos. Aquí aparecerán para preparar tu pedido.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 border-b border-carbon pb-1 text-sm font-medium text-carbon transition hover:text-piedra"
              >
                Seguir explorando
              </button>
            </div>
          ) : (
            <ListaCarrito
              cart={cart}
              updateQuantity={updateQuantity}
              removeFromCart={removeFromCart}
            />
          )}
        </div>

        {cart.length > 0 && (
          <footer className="border-t border-arena-oscura bg-marfil px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-5 sm:px-7">
            <div className="flex items-center justify-between">
              <span className="text-sm text-piedra">Subtotal</span>
              <span className="text-lg font-semibold text-carbon">
                {precio(totalPrice)}
                <span className="ml-1 text-sm font-normal text-piedra">
                  MXN
                </span>
              </span>
            </div>
            <p className="mt-1 text-xs text-piedra">
              El envío y la disponibilidad se confirman por WhatsApp.
            </p>
            {avisoEnvio && (
              <p
                className={`mt-2 text-sm ${
                  avisoEnvio.alcanzado
                    ? "font-medium text-carbon"
                    : "text-piedra"
                }`}
              >
                {avisoEnvio.alcanzado
                  ? `Tu pedido alcanza envío gratis desde ${precio(avisoEnvio.minimo)}`
                  : `Te faltan ${precio(avisoEnvio.faltante)} para envío gratis desde ${precio(avisoEnvio.minimo)}`}
                <span className="font-normal text-piedra">
                  {" "}
                  · se confirma por WhatsApp
                </span>
              </p>
            )}

            <Link
              href="/carrito"
              onClick={onClose}
              className="mt-5 flex min-h-12 w-full items-center justify-center gap-2 bg-carbon px-4 text-center text-[11px] font-medium uppercase tracking-[0.15em] text-marfil transition hover:bg-piedra focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-carbon"
            >
              Continuar con la entrega
            </Link>
            <button
              type="button"
              onClick={onClose}
              className="mt-3 w-full py-2 text-sm text-piedra transition hover:text-carbon"
            >
              Seguir comprando
            </button>
          </footer>
        )}
      </aside>
    </>
  );
}
