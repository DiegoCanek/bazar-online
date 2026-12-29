"use client";
import Link from "next/link";
import FavoritoButton from "@/components/FavoritoButton";
import { mensajeReposicion } from "@/components/WhatsAppButton";
import ProductImage from "@/components/ProductImage";
import { urlWhatsApp } from "@/lib/config";
import { registrarClicWhatsApp } from "@/utils/whatsapp";
import {
  esProductoDisponible,
  porcentajeDescuento,
  precio,
  stockMaximo,
  tieneOferta,
  tieneVariantes,
} from "@/lib/formato";
import type { Producto } from "@/lib/tipos";
import { useCart } from "@/context/CartContext";
import { useCartOverlay } from "@/context/CartOverlayContext";

type Props = {
  producto: Producto;
  priority?: boolean;
  unoptimized?: boolean;
  /** Proporción de la imagen; por defecto 4:5. */
  aspecto?: string;
  contain?: boolean;
};

export default function ProductCard({
  producto,
  priority = false,
  unoptimized = false,
  aspecto = "aspect-[4/5]",
  contain = false,
}: Props) {
  const { addToCart } = useCart();
  const { openSidebar } = useCartOverlay();
  const disponible = esProductoDisponible(producto);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!disponible) return;
    addToCart({
      id: producto.id,
      name: producto.nombre,
      price: producto.precio,
      image: producto.imagen,
      disponible: producto.disponible,
      codigo: producto.codigo,
      stockVariante: stockMaximo(producto),
    });
    // Siempre abre (sin invertir): si ya está abierto, se queda abierto.
    openSidebar();
  };

  return (
    <div className="group relative flex flex-col">
      <Link href={`/producto/${producto.id}`} className="relative">
        <div className={`relative ${aspecto} overflow-hidden bg-arena`}>
          <ProductImage
            src={producto.imagen}
            alt={producto.nombre}
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            priority={priority}
            unoptimized={unoptimized}
            contain={contain}
            className={`transition duration-500 group-hover:scale-[1.03] ${disponible ? "" : "opacity-70"}`}
          />
          {!disponible ? (
            <span className="absolute left-2 top-2 bg-carbon px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-marfil">
              Agotado
            </span>
          ) : tieneOferta(producto) ? (
            <span className="absolute left-2 top-2 border border-arena-oscura bg-marfil/95 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-carbon">
              -{porcentajeDescuento(producto)}%
            </span>
          ) : null}
          {disponible &&
            !tieneVariantes(producto) &&
            stockMaximo(producto) === 1 && (
              <span className="absolute bottom-2 left-2 border border-arena-oscura bg-marfil/95 px-2 py-1 text-[9px] font-semibold uppercase tracking-[0.14em] text-carbon">
                Pieza única
              </span>
            )}
        </div>
      </Link>
      <FavoritoButton productoId={producto.id} nombre={producto.nombre} />
      <div className="flex flex-col gap-0.5 pt-3">
        <span className="text-xs text-piedra">
          {producto.marca}
        </span>
        <h3 className="text-[13px] font-medium leading-snug text-carbon">
          {producto.nombre}
        </h3>
        <span className="text-[13px] text-piedra">
          {precio(producto.precio)}{" "}
          <span className="text-xs text-piedra">MXN</span>
          {tieneOferta(producto) && (
            <span className="ml-2 text-[12px] text-piedra/70 line-through">
              {precio(producto.precioAnterior!)}
            </span>
          )}
        </span>
        {disponible && tieneVariantes(producto) ? (
          <Link
            href={`/producto/${producto.id}`}
            className="mt-2 w-full bg-carbon py-2 text-center text-[11px] font-medium uppercase tracking-wider text-white rounded-sm transition-colors hover:bg-opacity-90"
          >
            Ver opciones
          </Link>
        ) : disponible ? (
          <button
            onClick={handleAddToCart}
            className="mt-2 w-full bg-carbon py-2 text-[11px] font-medium uppercase tracking-wider text-white transition-colors hover:bg-opacity-90"
          >
            Agregar al carrito
          </button>
        ) : (
          <>
            <button
              disabled
              aria-disabled="true"
              className="mt-2 w-full cursor-not-allowed bg-arena py-2 text-[11px] font-medium uppercase tracking-wider text-piedra"
            >
              Agotado
            </button>
            <a
              href={urlWhatsApp(mensajeReposicion(producto))}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => {
                e.stopPropagation();
                registrarClicWhatsApp({
                  origen: "reposicion",
                  productoId: producto.id,
                  codigo: producto.codigo,
                });
              }}
              className="mt-2 text-center text-xs text-carbon underline-offset-4 transition hover:text-carbon hover:underline"
            >
              Avísame si vuelve
            </a>
          </>
        )}
      </div>
    </div>
  );
}
