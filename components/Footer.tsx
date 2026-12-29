import Link from "next/link";
import { config, urlWhatsApp } from "@/lib/config";
import { etiquetaCategoria } from "@/lib/formato";
import { getCategorias } from "@/lib/productos";

const enlaceClase =
  "text-sm leading-relaxed text-piedra transition hover:text-piedra";

export default async function Footer() {
  const categorias = await getCategorias();

  return (
    <footer className="border-t border-arena-oscura bg-arena/40">
      <div className="mx-auto grid w-full max-w-7xl gap-12 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:py-16">
        {/* Marca */}
        <div className="max-w-sm lg:col-span-4">
          <p className="text-base font-semibold uppercase tracking-[0.26em] text-carbon">
            {config.nombre}
          </p>
          <p className="mt-4 text-sm leading-relaxed text-piedra">
            {config.descripcion}
          </p>
          <a
            href={urlWhatsApp("Hola, me gustaría más información del catálogo.")}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-block bg-carbon px-5 py-3 text-[11px] uppercase tracking-[0.16em] text-marfil transition hover:bg-piedra"
          >
            Escríbenos por WhatsApp
          </a>
        </div>

        {/* Explorar */}
        <nav aria-label="Explorar" className="lg:col-span-2">
          <p className="text-base font-medium text-carbon">
            Explorar
          </p>
          <ul className="mt-5 flex flex-col gap-3">
            <li>
              <Link href="/catalogo" className={enlaceClase}>
                Catálogo completo
              </Link>
            </li>
            <li>
              <Link href="/ofertas" className={enlaceClase}>
                Ofertas
              </Link>
            </li>
            <li>
              <Link href="/marcas" className={enlaceClase}>
                Marcas
              </Link>
            </li>
            <li>
              <Link href="/favoritos" className={enlaceClase}>
                Mis favoritos
              </Link>
            </li>
          </ul>
        </nav>

        {/* Categorías */}
        <nav aria-label="Categorías" className="lg:col-span-2">
          <p className="text-base font-medium text-carbon">
            Categorías
          </p>
          <ul className="mt-5 flex flex-col gap-3">
            {categorias.map((categoria) => (
              <li key={categoria}>
                <Link href={`/categoria/${categoria}`} className={enlaceClase}>
                  {etiquetaCategoria(categoria)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Ayuda */}
        <nav aria-label="Información" className="lg:col-span-2">
          <p className="text-base font-medium text-carbon">
            Ayuda
          </p>
          <ul className="mt-5 flex flex-col gap-3">
            <li>
              <Link href="/contacto" className={enlaceClase}>
                Contacto
              </Link>
            </li>
            <li>
              <Link href="/#como-comprar" className={enlaceClase}>
                Cómo comprar
              </Link>
            </li>
            <li>
              <Link href="/preguntas-frecuentes" className={enlaceClase}>
                Preguntas frecuentes
              </Link>
            </li>
            <li>
              <Link href="/politicas" className={enlaceClase}>
                Políticas
              </Link>
            </li>
            <li>
              <Link href="/privacidad" className={enlaceClase}>
                Aviso de privacidad
              </Link>
            </li>
          </ul>
        </nav>

        {/* Visítanos */}
        <div className="lg:col-span-2">
          <p className="text-base font-medium text-carbon">
            Visítanos
          </p>
          <address className="mt-5 flex flex-col gap-3 text-sm not-italic leading-relaxed text-piedra">
            <p>{config.direccion}</p>
            <p>{config.horario}</p>
            <p>{config.ciudad}</p>
          </address>
        </div>
      </div>

      <div className="border-t border-arena-oscura">
        <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-piedra sm:flex-row sm:px-6">
          <p>© {config.nombre}</p>
          <p>Marcas seleccionadas · {config.ciudad}</p>
        </div>
      </div>
    </footer>
  );
}
