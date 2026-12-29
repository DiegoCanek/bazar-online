import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex w-full max-w-3xl flex-col items-center px-4 py-24 text-center sm:px-6 lg:py-32">
      <h1 className="text-3xl font-light leading-tight tracking-tight text-carbon sm:text-5xl">
        Esta página no existe.
      </h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-piedra">
        Puede que el enlace haya cambiado o que la pieza ya no esté disponible.
        Vuelve al inicio o explora el catálogo para seguir mirando.
      </p>
      <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="bg-carbon px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-marfil transition hover:bg-piedra"
        >
          Volver al inicio
        </Link>
        <Link
          href="/catalogo"
          className="border border-arena-oscura px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-carbon transition hover:border-carbon"
        >
          Explorar catálogo
        </Link>
      </div>
    </section>
  );
}
