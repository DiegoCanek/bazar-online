"use client";

import { urlWhatsApp } from "@/lib/config";
import { precio } from "@/lib/formato";
import type { Producto } from "@/lib/tipos";
import { registrarClicWhatsApp } from "@/utils/whatsapp";

type Props = {
  producto?: Producto;
  variant?: "solid" | "outline";
  className?: string;
  /** Texto del mensaje; si se omite, se arma desde `producto`. */
  mensajePersonalizado?: string;
  /** Texto visible del botón; por defecto "Consultar por WhatsApp". */
  etiqueta?: string;
};

/** Mensaje de WhatsApp para pedir aviso cuando una pieza agotada vuelva a entrar. */
export function mensajeReposicion(producto: Producto) {
  const codigo = producto.codigo ? ` (Cód. ${producto.codigo})` : "";
  return `Hola, quiero que me avises si vuelve a entrar "${producto.nombre}"${codigo}. Gracias.`;
}

export default function WhatsAppButton({
  producto,
  variant = "solid",
  className = "",
  mensajePersonalizado,
  etiqueta = "Consultar por WhatsApp",
}: Props) {
  const mensaje =
    mensajePersonalizado ??
    (producto
      ? `Hola, me interesa "${producto.nombre}" (${precio(producto.precio)}) del catálogo. ¿Está disponible?`
      : "Hola, me gustaría más información del catálogo.");

  const estilos =
    variant === "outline"
      ? "border border-arena-oscura text-carbon hover:border-carbon"
      : "bg-carbon text-marfil hover:bg-piedra";

  return (
    <a
      href={urlWhatsApp(mensaje)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() =>
        registrarClicWhatsApp({
          origen: mensajePersonalizado
            ? "reposicion"
            : producto
              ? "detalle"
              : "general",
          productoId: producto?.id,
          codigo: producto?.codigo,
        })
      }
      className={`inline-flex items-center justify-center gap-2 px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.14em] transition ${estilos} ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-4 w-4"
        aria-hidden="true"
      >
        <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
        <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
      </svg>
      {etiqueta}
    </a>
  );
}
