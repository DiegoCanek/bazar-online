"use client";

import { useEffect, useRef, useState } from "react";

type CompartirProductoProps = {
  /** Slug del producto, para armar la URL pública. */
  id: string;
  titulo: string;
  descripcion?: string;
};

const claseBoton =
  "flex flex-1 items-center justify-center gap-2 border border-carbon px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-carbon transition hover:bg-arena";

/** Botones para compartir la pieza (Web Share API) y copiar su enlace. */
export default function CompartirProducto({
  id,
  titulo,
  descripcion,
}: CompartirProductoProps) {
  const [copiado, setCopiado] = useState(false);
  const temporizador = useRef<number | undefined>(undefined);

  useEffect(() => {
    return () => {
      if (temporizador.current !== undefined) {
        window.clearTimeout(temporizador.current);
      }
    };
  }, []);

  const urlProducto = () => `${window.location.origin}/producto/${id}`;

  const copiarEnlace = async () => {
    try {
      await navigator.clipboard.writeText(urlProducto());
    } catch {
      // Respaldo para navegadores sin Clipboard API.
      const campo = document.createElement("textarea");
      campo.value = urlProducto();
      campo.style.position = "fixed";
      campo.style.opacity = "0";
      document.body.appendChild(campo);
      campo.select();
      document.execCommand("copy");
      document.body.removeChild(campo);
    }

    setCopiado(true);
    temporizador.current = window.setTimeout(() => setCopiado(false), 2500);
  };

  const compartir = async () => {
    const url = urlProducto();

    if (navigator.share) {
      try {
        await navigator.share({
          title: titulo,
          text: descripcion ?? titulo,
          url,
        });
        return;
      } catch (error) {
        // El usuario canceló el diálogo: no hay nada que hacer.
        if (error instanceof DOMException && error.name === "AbortError") {
          return;
        }
      }
    }

    void copiarEnlace();
  };

  return (
    <div>
      <div className="flex gap-3">
        <button
          type="button"
          onClick={() => void compartir()}
          className={claseBoton}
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
            <circle cx="18" cy="5" r="3" />
            <circle cx="6" cy="12" r="3" />
            <circle cx="18" cy="19" r="3" />
            <path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4" />
          </svg>
          Compartir
        </button>

        <button
          type="button"
          onClick={() => void copiarEnlace()}
          className={claseBoton}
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
            <path d="M10 14a5 5 0 0 0 7.1 0l2.4-2.4a5 5 0 0 0-7-7.1L11 6" />
            <path d="M14 10a5 5 0 0 0-7.1 0L4.5 12.4a5 5 0 0 0 7 7.1L13 18" />
          </svg>
          {copiado ? "¡Copiado!" : "Copiar enlace"}
        </button>
      </div>

      <span aria-live="polite" className="sr-only">
        {copiado ? "Enlace copiado al portapapeles" : ""}
      </span>
    </div>
  );
}
