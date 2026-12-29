"use client";

import { useCart } from "@/components/CartContext";
import ProductImage from "@/components/ProductImage";
import { urlWhatsApp } from "@/lib/config";
import { precio } from "@/lib/formato";

export default function CartDrawer() {
  const {
    items,
    abierto,
    setAbierto,
    cambiarCantidad,
    quitar,
    vaciar,
    totalPiezas,
    totalPrecio,
  } = useCart();

  if (!abierto) return null;

  const lineas = items.map(
    ({ producto, cantidad }) =>
      `• ${cantidad}x ${producto.nombre} (${precio(producto.precio * cantidad)} MXN)`,
  );
  const mensaje = `Hola, me gustaría hacer el siguiente pedido:\n\n${lineas.join("\n")}\n\nTotal estimado: ${precio(totalPrecio)} MXN`;

  return (
    <div
      className="fixed inset-0 z-[60] flex justify-end bg-carbon/40 backdrop-blur-[1px]"
      onClick={() => setAbierto(false)}
      role="dialog"
      aria-modal="true"
      aria-label="Tu pedido"
    >
      <div
        className="flex h-full w-full max-w-md flex-col bg-marfil shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-arena-oscura px-5 py-4">
          <h2 className="text-[12px] font-semibold uppercase tracking-[0.18em] text-carbon">
            Tu pedido ({totalPiezas})
          </h2>
          <button
            type="button"
            onClick={() => setAbierto(false)}
            className="text-[11px] uppercase tracking-[0.14em] text-piedra transition hover:text-carbon"
          >
            Cerrar
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <p className="text-sm text-piedra">
                Aún no has agregado piezas a tu pedido.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-arena-oscura">
              {items.map(({ producto, cantidad }) => (
                <li key={producto.id} className="flex gap-4 py-4">
                  <div className="relative h-20 w-16 shrink-0 overflow-hidden bg-arena">
                    <ProductImage
                      src={producto.imagen}
                      alt={producto.nombre}
                      sizes="64px"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.14em] text-piedra">
                          {producto.marca}
                        </p>
                        <p className="text-[13px] font-medium text-carbon">
                          {producto.nombre}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => quitar(producto.id)}
                        className="text-[10px] uppercase tracking-[0.12em] text-piedra transition hover:text-carbon"
                      >
                        Quitar
                      </button>
                    </div>

                    <div className="mt-2 flex items-center justify-between">
                      <div className="inline-flex items-center border border-arena-oscura">
                        <button
                          type="button"
                          onClick={() =>
                            cambiarCantidad(producto.id, cantidad - 1)
                          }
                          aria-label="Disminuir cantidad"
                          className="px-2.5 py-1 text-xs text-carbon transition hover:bg-arena"
                        >
                          -
                        </button>
                        <span className="px-2.5 text-xs text-carbon">
                          {cantidad}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            cambiarCantidad(producto.id, cantidad + 1)
                          }
                          aria-label="Aumentar cantidad"
                          className="px-2.5 py-1 text-xs text-carbon transition hover:bg-arena"
                        >
                          +
                        </button>
                      </div>
                      <span className="text-[13px] text-carbon">
                        {precio(producto.precio * cantidad)} MXN
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-arena-oscura px-5 py-4">
            <div className="mb-4 flex items-baseline justify-between">
              <span className="text-[11px] uppercase tracking-[0.14em] text-piedra">
                Total estimado
              </span>
              <span className="text-base font-medium text-carbon">
                {precio(totalPrecio)} MXN
              </span>
            </div>
            <div className="flex flex-col gap-2">
              <a
                href={urlWhatsApp(mensaje)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center bg-carbon px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-marfil transition hover:bg-piedra"
              >
                Enviar pedido por WhatsApp
              </a>
              <button
                type="button"
                onClick={vaciar}
                className="w-full py-2 text-[11px] uppercase tracking-[0.14em] text-piedra transition hover:text-carbon"
              >
                Vaciar pedido
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
