import Link from "next/link";
import { config, urlWhatsApp } from "@/lib/config";
import { getCategorias } from "@/lib/productos";
import BuscadorHeader from "@/components/BuscadorHeader";
import CartControls from "@/components/CartControls";
import NavCategorias from "@/components/NavCategorias";
import NavLink from "@/components/NavLink";

export default async function Navbar() {
  const categorias = await getCategorias();

  return (
    <header className="sticky top-0 z-50 border-b border-arena-oscura bg-marfil/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:h-20">
        <Link href="/" className="min-w-0 shrink-0">
          <span className="whitespace-nowrap text-[13px] font-semibold uppercase tracking-[0.18em] text-carbon sm:text-lg sm:tracking-[0.26em]">
            {config.nombre}
          </span>
        </Link>

        <div className="flex shrink-0 items-center gap-3 sm:gap-6">
          <BuscadorHeader />

          <nav
            aria-label="Navegación principal"
            className="hidden items-center gap-6 lg:flex"
          >
            <NavLink
              href="/catalogo"
              className="whitespace-nowrap text-[12px] uppercase tracking-[0.14em] text-carbon transition hover:text-piedra"
            >
              Catálogo
            </NavLink>
            <NavLink
              href="/marcas"
              className="whitespace-nowrap text-[12px] uppercase tracking-[0.14em] text-carbon transition hover:text-piedra"
            >
              Marcas
            </NavLink>
            <NavLink
              href="/favoritos"
              className="whitespace-nowrap text-[12px] uppercase tracking-[0.14em] text-carbon transition hover:text-piedra"
            >
              Favoritos
            </NavLink>
          </nav>

          <span aria-hidden="true" className="hidden h-4 w-px bg-arena-oscura lg:block" />

          <div className="flex items-center gap-3 sm:gap-6">
            <a
              href={urlWhatsApp("Hola, me gustaría más información del catálogo.")}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Escríbenos por WhatsApp"
              className="flex items-center gap-2 whitespace-nowrap text-[12px] uppercase tracking-[0.14em] text-carbon transition hover:text-piedra"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5 shrink-0 sm:h-4 sm:w-4"
                aria-hidden="true"
              >
                <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
                <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
              </svg>
              <span className="hidden lg:inline">WhatsApp</span>
            </a>

            <CartControls />
          </div>
        </div>
      </div>

      <NavCategorias categorias={categorias} />
    </header>
  );
}
