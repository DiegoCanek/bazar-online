"use client";

import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { useCartOverlay } from "@/context/CartOverlayContext";
import {
  esProductoDisponible,
  esVarianteDisponible,
  etiquetaStock,
  etiquetaVariante,
  stockMaximo,
  tieneVariantes,
} from "@/lib/formato";
import type { Producto } from "@/lib/tipos";

export default function AgregarAlCarritoButton({
  producto,
}: {
  producto: Producto;
}) {
  const { addToCart } = useCart();
  const { openSidebar } = useCartOverlay();
  const [talla, setTalla] = useState("");
  const [color, setColor] = useState("");

  if (!esProductoDisponible(producto)) {
    return (
      <button
        type="button"
        disabled
        aria-disabled="true"
        className="flex w-full cursor-not-allowed items-center justify-center gap-2 bg-arena px-6 py-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-piedra"
      >
        Producto agotado
      </button>
    );
  }

  const conVariantes = tieneVariantes(producto);
  const faltaTalla = (producto.tallas?.length ?? 0) > 0 && talla === "";
  const faltaColor = (producto.colores?.length ?? 0) > 0 && color === "";
  const faltaSeleccion = faltaTalla || faltaColor;
  const varianteAgotada =
    !faltaSeleccion && !esVarianteDisponible(producto, talla || undefined, color || undefined);
  const stockElegido = stockMaximo(
    producto,
    talla || undefined,
    color || undefined,
  );
  const bloqueado = faltaSeleccion || varianteAgotada;

  const grupoOpciones = (
    titulo: string,
    opciones: string[],
    seleccion: string,
    alElegir: (valor: string) => void,
    esOpcion: (valor: string) => boolean,
  ) => (
    <div>
      <span className="text-sm font-medium text-carbon">
        {titulo}
        {seleccion && (
          <span className="font-normal text-piedra">
            {" · "}
            {seleccion}
          </span>
        )}
      </span>
      <div className="mt-2 flex flex-wrap gap-2">
        {opciones.map((opcion) => {
          const agotada = !esOpcion(opcion);
          return (
            <button
              key={opcion}
              type="button"
              disabled={agotada}
              aria-disabled={agotada || undefined}
              onClick={() => alElegir(opcion)}
              aria-pressed={seleccion === opcion}
              title={agotada ? `${opcion}: agotada` : undefined}
              className={`min-h-10 min-w-12 border px-3 text-[11px] font-semibold uppercase tracking-[0.12em] transition ${
                agotada
                  ? "cursor-not-allowed border-arena-oscura bg-arena/60 text-piedra/60 line-through"
                  : seleccion === opcion
                    ? "border-carbon bg-carbon text-marfil"
                    : "border-arena-oscura bg-marfil text-carbon hover:border-carbon"
              }`}
            >
              {opcion}
            </button>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="flex flex-col gap-5">
      {conVariantes && producto.tallas && producto.tallas.length > 0 &&
        grupoOpciones(
          "Talla",
          producto.tallas,
          talla,
          setTalla,
          (valor) =>
            esVarianteDisponible(
              producto,
              valor,
              color || undefined,
            ),
        )}
      {conVariantes && producto.tallas && producto.tallas.length > 0 && (
        <details className="group">
          <summary className="w-fit cursor-pointer list-none text-sm text-piedra underline-offset-4 transition hover:text-carbon hover:underline [&::-webkit-details-marker]:hidden">
            Guía de tallas
          </summary>
          <div className="mt-3 overflow-x-auto border border-arena-oscura">
            <table className="w-full min-w-72 text-left text-[12px] text-piedra">
              <thead>
                <tr className="bg-arena/60 text-carbon">
                  <th scope="col" className="px-3 py-2 font-semibold">Talla</th>
                  <th scope="col" className="px-3 py-2 font-semibold">Pecho (cm)</th>
                  <th scope="col" className="px-3 py-2 font-semibold">Cintura (cm)</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["CH", "86–91", "71–76"],
                  ["M", "91–97", "76–81"],
                  ["G", "97–104", "81–89"],
                  ["XG", "104–112", "89–97"],
                ].map(([medidaTalla, pecho, cintura]) => (
                  <tr key={medidaTalla} className="border-t border-arena-oscura/70">
                    <td className="px-3 py-2 font-semibold text-carbon">{medidaTalla}</td>
                    <td className="px-3 py-2">{pecho}</td>
                    <td className="px-3 py-2">{cintura}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-piedra">
            Referencia general en centímetros. Si estás entre dos tallas,
            confírmalo por WhatsApp antes de pedir.
          </p>
        </details>
      )}
      {conVariantes && producto.colores && producto.colores.length > 0 &&
        grupoOpciones(
          "Color",
          producto.colores,
          color,
          setColor,
          (valor) =>
            esVarianteDisponible(
              producto,
              talla || undefined,
              valor,
            ),
        )}

      <p className="text-sm text-piedra">{etiquetaStock(stockElegido)}</p>

      <button
        type="button"
        disabled={bloqueado}
        aria-disabled={bloqueado || undefined}
        onClick={() => {
          addToCart({
            id: producto.id,
            name: producto.nombre,
            price: producto.precio,
            image: producto.imagen,
            disponible: producto.disponible,
            codigo: producto.codigo,
            talla: talla || undefined,
            color: color || undefined,
            variante: etiquetaVariante(talla, color) || undefined,
            stockVariante: stockElegido,
          });
          // Siempre abre (sin invertir): si ya está abierto, se queda abierto.
          openSidebar();
        }}
        className={`flex w-full items-center justify-center gap-2 px-6 py-4 text-[11px] font-semibold uppercase tracking-[0.18em] transition ${
          bloqueado
            ? "cursor-not-allowed border border-arena-oscura bg-transparent text-piedra"
            : "bg-carbon text-marfil hover:bg-piedra"
        }`}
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
          <path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z" />
        </svg>
        {varianteAgotada
          ? "Variante agotada"
          : faltaSeleccion
            ? faltaTalla && faltaColor
              ? "Elige talla y color"
              : faltaTalla
                ? "Elige tu talla"
                : "Elige un color"
            : "Agregar al carrito"}
      </button>
    </div>
  );
}
