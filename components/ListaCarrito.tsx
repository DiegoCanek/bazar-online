"use client";

import ProductImage from "@/components/ProductImage";
import { etiquetaStock, precio } from "@/lib/formato";
import type { CartItem } from "@/context/CartContext";

type Props = {
  cart: CartItem[];
  updateQuantity: (itemKey: string, quantity: number) => void;
  removeFromCart: (itemKey: string) => void;
  grande?: boolean;
};

/** Lista editable de piezas del carrito, compartida por el sidebar y /carrito. */
export default function ListaCarrito({
  cart,
  updateQuantity,
  removeFromCart,
  grande = false,
}: Props) {
  return (
    <ul className="divide-y divide-arena-oscura">
      {cart.map((item) => (
        <li key={item.cartKey} className="flex gap-4 py-5">
          <div
            className={`relative shrink-0 overflow-hidden bg-arena ${
              grande ? "h-32 w-28 sm:h-36 sm:w-32" : "h-24 w-20 sm:h-28 sm:w-24"
            }`}
          >
            <ProductImage
              src={item.image}
              alt={item.name}
              sizes={grande ? "128px" : "96px"}
            />
          </div>

          <div className="flex min-w-0 flex-1 flex-col">
            <div className="flex items-start justify-between gap-3">
              <h3 className="line-clamp-2 text-sm font-medium leading-5 text-carbon">
                {item.name}
              </h3>
              <span className="shrink-0 text-sm font-medium text-carbon">
                {precio(item.price * item.quantity)}
              </span>
            </div>
            <p className="mt-1 text-xs text-piedra">
              {precio(item.price)} c/u
              {[item.variante, item.codigo ? `Cód. ${item.codigo}` : ""]
                .filter(Boolean)
                .map((texto) => (
                  <span key={texto}> · {texto}</span>
                ))}
            </p>
            {item.disponible === false ? (
              <p className="mt-1 text-sm font-medium text-carbon">
                Agotado · Quítalo del carrito
              </p>
            ) : (
              item.stockVariante !== undefined && (
                <p className="mt-1 text-xs text-piedra">
                  {etiquetaStock(item.stockVariante)}
                </p>
              )
            )}

            <div className="mt-auto flex items-center justify-between pt-3">
              <div className="flex h-8 items-center border border-arena-oscura">
                <button
                  type="button"
                  onClick={() => updateQuantity(item.cartKey, item.quantity - 1)}
                  aria-label={`Quitar una unidad de ${item.name}`}
                  className="flex h-full w-8 items-center justify-center text-carbon transition hover:bg-arena"
                >
                  −
                </button>
                <span className="w-7 text-center text-xs tabular-nums text-carbon">
                  {item.quantity}
                </span>
                <button
                  type="button"
                  disabled={
                    item.disponible === false ||
                    (item.stockVariante !== undefined &&
                      item.quantity >= item.stockVariante)
                  }
                  aria-disabled={
                    item.disponible === false ||
                    (item.stockVariante !== undefined &&
                      item.quantity >= item.stockVariante) ||
                    undefined
                  }
                  onClick={() => updateQuantity(item.cartKey, item.quantity + 1)}
                  aria-label={`Agregar una unidad de ${item.name}`}
                  className="flex h-full w-8 items-center justify-center text-carbon transition hover:bg-arena disabled:cursor-not-allowed disabled:opacity-35"
                >
                  +
                </button>
              </div>
              <button
                type="button"
                onClick={() => removeFromCart(item.cartKey)}
                className="text-xs text-piedra underline decoration-arena-oscura underline-offset-4 transition hover:text-carbon"
              >
                Eliminar
              </button>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
