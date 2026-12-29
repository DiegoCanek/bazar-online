"use client";

import { useEffect, useState } from "react";
import {
  EVENTO_FAVORITOS,
  alternarFavorito,
  leerFavoritos,
} from "@/lib/favoritos";

/** IDs favoritos del visitante, sincronizados entre botones y pestañas abiertas. */
export function useFavoritos(): { ids: string[]; cargado: boolean } {
  const [ids, setIds] = useState<string[]>([]);
  const [cargado, setCargado] = useState(false);

  useEffect(() => {
    const actualizar = () => setIds(leerFavoritos());
    queueMicrotask(() => {
      actualizar();
      setCargado(true);
    });
    window.addEventListener(EVENTO_FAVORITOS, actualizar);
    window.addEventListener("storage", actualizar);
    return () => {
      window.removeEventListener(EVENTO_FAVORITOS, actualizar);
      window.removeEventListener("storage", actualizar);
    };
  }, []);

  return { ids, cargado };
}

function Corazon({ relleno }: { relleno: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill={relleno ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-4 w-4"
    >
      <path d="M12 20.5C7 16.5 3 13.3 3 9.3 3 6.4 5.2 4.5 7.7 4.5c1.7 0 3.4.9 4.3 2.4.9-1.5 2.6-2.4 4.3-2.4 2.5 0 4.7 1.9 4.7 4.8 0 4-4 7.2-9 11.2Z" />
    </svg>
  );
}

type Props = {
  productoId: string;
  nombre: string;
  /** Sobre la foto de la tarjeta o botón ancho en el detalle. */
  variante?: "tarjeta" | "detalle";
};

export default function FavoritoButton({
  productoId,
  nombre,
  variante = "tarjeta",
}: Props) {
  const { ids } = useFavoritos();
  const favorito = ids.includes(productoId);
  const etiqueta = favorito
    ? `Quitar ${nombre} de favoritos`
    : `Agregar ${nombre} a favoritos`;

  const manejarClic = (evento: React.MouseEvent) => {
    evento.preventDefault();
    evento.stopPropagation();
    alternarFavorito(productoId);
  };

  if (variante === "detalle") {
    return (
      <button
        type="button"
        onClick={manejarClic}
        aria-pressed={favorito}
        aria-label={etiqueta}
        className={`flex w-full items-center justify-center gap-2 border px-4 py-3 text-[11px] font-medium uppercase tracking-[0.15em] transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-carbon ${
          favorito
            ? "border-carbon bg-arena text-carbon"
            : "border-arena-oscura text-carbon hover:border-carbon"
        }`}
      >
        <Corazon relleno={favorito} />
        {favorito ? "En favoritos" : "Agregar a favoritos"}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={manejarClic}
      aria-pressed={favorito}
      aria-label={etiqueta}
      className={`absolute right-2 top-2 z-10 flex h-9 w-9 items-center justify-center border transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-carbon ${
        favorito
          ? "border-carbon bg-marfil text-carbon"
          : "border-arena-oscura bg-marfil/95 text-carbon hover:border-carbon hover:text-piedra"
      }`}
    >
      <Corazon relleno={favorito} />
    </button>
  );
}
