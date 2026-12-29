import type { Metadata } from "next";
import Link from "next/link";
import { getMarcasConConteo } from "@/lib/productos";
import { compartir } from "@/lib/seo";

const descripcionMarcas =
  "Todas las marcas que forman parte del bazar: Adidas, Puma, Coach, Nike, Zara y más. Entra a una para ver sus piezas.";

export const metadata: Metadata = {
  title: "Marcas",
  description: descripcionMarcas,
  ...compartir({ titulo: "Marcas", descripcion: descripcionMarcas }),
};

export default async function MarcasPage() {
  const marcas = await getMarcasConConteo();

  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:py-14">
      <header className="border-b border-arena-oscura pb-8">
        <div className="max-w-2xl">
          <h1 className="text-3xl font-light tracking-tight text-carbon sm:text-4xl">
            Marcas
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-piedra">
            Todas las marcas que forman parte del bazar. Entra a una para ver
            sus piezas.
          </p>
        </div>
      </header>

      <ul className="mt-8 grid grid-cols-2 border-l border-t border-arena-oscura sm:grid-cols-3 lg:grid-cols-4">
        {marcas.map((marca) => (
          <li
            key={marca.slug}
            className="border-b border-r border-arena-oscura"
          >
            <Link
              href={`/marca/${marca.slug}`}
              className="group flex h-full min-h-32 flex-col justify-between gap-6 p-5 transition hover:bg-arena"
            >
              <span className="text-lg font-light text-carbon sm:text-xl">
                {marca.nombre}
              </span>
              <span className="flex items-center justify-between text-xs text-piedra">
                {marca.total} {marca.total === 1 ? "pieza" : "piezas"}
                <span
                  aria-hidden="true"
                  className="transition group-hover:translate-x-1"
                >
                  →
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
