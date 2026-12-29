"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { config } from "@/lib/config";

/** Se muestra una sola vez por navegador; el visitante puede cerrarlo sin volver a verlo. */
const CLAVE = "bazar_aviso_whatsapp";

export default function AvisoCompraWhatsApp() {
  const [visible, setVisible] = useState(false);
  const dialogoRef = useRef<HTMLDivElement>(null);
  const botonEntendidoRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let activo = true;
    let yaVisto = false;
    try {
      yaVisto = window.localStorage.getItem(CLAVE) === "1";
    } catch {
      // Si el navegador bloquea localStorage, el aviso se muestra de todos modos.
    }
    if (!yaVisto) {
      queueMicrotask(() => {
        if (activo) setVisible(true);
      });
    }
    return () => {
      activo = false;
    };
  }, []);

  const cerrar = useCallback(() => {
    try {
      window.localStorage.setItem(CLAVE, "1");
    } catch {
      // Sin almacenamiento, el aviso solo se cierra en esta visita.
    }
    setVisible(false);
  }, []);

  useEffect(() => {
    if (!visible) return;

    const anterior = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    botonEntendidoRef.current?.focus();

    const alTeclear = (evento: KeyboardEvent) => {
      if (evento.key === "Escape") {
        cerrar();
        return;
      }
      if (evento.key !== "Tab") return;

      const enfocables = dialogoRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])',
      );
      if (!enfocables || enfocables.length === 0) return;
      const lista = Array.from(enfocables);
      const primero = lista[0];
      const ultimo = lista[lista.length - 1];

      if (evento.shiftKey && document.activeElement === primero) {
        evento.preventDefault();
        ultimo.focus();
      } else if (!evento.shiftKey && document.activeElement === ultimo) {
        evento.preventDefault();
        primero.focus();
      }
    };

    window.addEventListener("keydown", alTeclear);
    return () => {
      document.body.style.overflow = anterior;
      window.removeEventListener("keydown", alTeclear);
    };
  }, [visible, cerrar]);

  if (!visible) return null;

  return (
    <div
      className="fixed inset-0 z-[95] flex items-center justify-center bg-carbon/60 p-4"
      onClick={(evento) => {
        if (evento.target === evento.currentTarget) cerrar();
      }}
    >
      <div
        ref={dialogoRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="aviso-compra-whatsapp-titulo"
        className="relative w-[min(32rem,100%)] border border-arena-oscura bg-marfil p-6 sm:p-9"
      >
        <button
          type="button"
          onClick={cerrar}
          aria-label="Cerrar aviso"
          className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center text-piedra transition hover:text-carbon"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            className="h-4 w-4"
            aria-hidden="true"
          >
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>

        <h2
          id="aviso-compra-whatsapp-titulo"
          className="text-2xl font-light leading-tight tracking-tight text-carbon sm:text-3xl"
        >
          Tus compras se realizan por WhatsApp
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-piedra">
          En {config.nombre} no hay pago en línea ni cartera digital. Armas tu
          carrito y nos envías el resumen por WhatsApp para confirmar
          disponibilidad, entrega y forma de pago.
        </p>

        <ul className="mt-5 space-y-2 border-y border-arena-oscura py-4 text-sm text-carbon">
          <li>· Precios en pesos mexicanos (MXN).</li>
          <li>· El envío y la disponibilidad se confirman por WhatsApp.</li>
          <li>· Solo usamos tu número de WhatsApp para atenderte.</li>
        </ul>

        <div className="mt-6 flex flex-wrap items-center gap-4">
          <button
            ref={botonEntendidoRef}
            type="button"
            onClick={cerrar}
            className="bg-carbon px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-marfil transition hover:bg-piedra"
          >
            Entendido
          </button>
          <Link
            href="/#como-comprar"
            onClick={cerrar}
            className="border-b border-carbon pb-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-carbon transition hover:border-piedra hover:text-piedra"
          >
            Cómo comprar
          </Link>
        </div>
      </div>
    </div>
  );
}
