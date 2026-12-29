"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import ProductImage from "@/components/ProductImage";

type Foto = {
  src: string;
  alt: string;
};

export default function ProductGallery({ fotos }: { fotos: Foto[] }) {
  const [activa, setActiva] = useState(0);
  const [ampliada, setAmpliada] = useState(false);
  const botonPrincipalRef = useRef<HTMLButtonElement>(null);

  const irA = useCallback(
    (nueva: number) => {
      if (fotos.length === 0) return;
      setActiva((nueva + fotos.length) % fotos.length);
    },
    [fotos.length],
  );

  useEffect(() => {
    if (!ampliada) return;

    const anterior = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const alTeclear = (evento: KeyboardEvent) => {
      if (evento.key === "Escape") setAmpliada(false);
      if (evento.key === "ArrowRight") irA(activa + 1);
      if (evento.key === "ArrowLeft") irA(activa - 1);
    };

    window.addEventListener("keydown", alTeclear);
    return () => {
      document.body.style.overflow = anterior;
      window.removeEventListener("keydown", alTeclear);
    };
  }, [ampliada, activa, irA]);

  const cerrar = () => {
    setAmpliada(false);
    botonPrincipalRef.current?.focus();
  };

  if (fotos.length === 0) return null;

  const indice = Math.min(activa, fotos.length - 1);
  const principal = fotos[indice];

  return (
    <div className="flex flex-col-reverse gap-3 md:flex-row md:gap-3">
      {fotos.length > 1 && (
        <ul className="flex gap-2 md:w-16 md:flex-col lg:w-20">
          {fotos.map((foto, i) => (
            <li key={`${foto.src}-${i}`} className="md:w-full">
              <button
                type="button"
                onClick={() => setActiva(i)}
                aria-label={`Ver foto ${i + 1} de ${fotos.length}`}
                aria-pressed={i === indice}
                className={`relative block aspect-square w-16 overflow-hidden bg-arena transition md:w-full ${
                  i === indice
                    ? "ring-1 ring-carbon ring-offset-2 ring-offset-marfil"
                    : "opacity-60 hover:opacity-100"
                }`}
              >
                <ProductImage src={foto.src} alt="" sizes="80px" />
              </button>
            </li>
          ))}
        </ul>
      )}

      <button
        ref={botonPrincipalRef}
        type="button"
        onClick={() => setAmpliada(true)}
        aria-label="Ampliar foto"
        className="group relative block aspect-square max-h-[68vh] w-full flex-1 overflow-hidden bg-arena"
      >
        <ProductImage
          src={principal.src}
          alt={principal.alt}
          sizes="(max-width: 768px) 100vw, 45vw"
          priority
        />
        <span className="absolute left-4 top-4 bg-marfil/90 px-2.5 py-1 text-[11px] font-medium tracking-[0.12em] text-carbon">
          {indice + 1}/{fotos.length}
        </span>
        <span className="absolute bottom-4 right-4 flex h-9 w-9 items-center justify-center bg-marfil/90 text-carbon transition group-hover:bg-marfil">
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
            <circle cx="11" cy="11" r="7" />
            <path d="m21 21-4.3-4.3M11 8v6M8 11h6" />
          </svg>
        </span>
      </button>

      {ampliada && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Foto ${indice + 1} de ${fotos.length}: ${principal.alt}`}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-carbon/95 p-4"
          onClick={(evento) => {
            if (evento.target === evento.currentTarget) cerrar();
          }}
        >
          <button
            type="button"
            onClick={cerrar}
            aria-label="Cerrar foto ampliada"
            autoFocus
            className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center bg-marfil text-carbon transition hover:bg-arena"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              className="h-5 w-5"
              aria-hidden="true"
            >
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>

          <div className="relative h-[82vh] w-full max-w-5xl">
            <ProductImage
              src={principal.src}
              alt={principal.alt}
              sizes="100vw"
              priority
              contain
            />
          </div>

          <span className="absolute left-4 top-5 text-[11px] font-medium tracking-[0.12em] text-marfil">
            {indice + 1}/{fotos.length}
          </span>

          {fotos.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => irA(indice - 1)}
                aria-label="Foto anterior"
                className="absolute left-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center bg-marfil/90 text-carbon transition hover:bg-marfil"
              >
                ←
              </button>
              <button
                type="button"
                onClick={() => irA(indice + 1)}
                aria-label="Foto siguiente"
                className="absolute right-4 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center bg-marfil/90 text-carbon transition hover:bg-marfil"
              >
                →
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
}
