"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import FiltrosCatalogo from "@/components/FiltrosCatalogo";
import Pagination from "@/components/Pagination";
import ProductGrid from "@/components/ProductGrid";
import SearchInput from "@/components/SearchInput";
import { urlWhatsApp } from "@/lib/config";
import { comportamientoScroll } from "@/lib/movimiento";
import {
  coincideConBusqueda,
  esProductoDisponible,
  etiquetaCategoria,
  tieneOferta,
} from "@/lib/formato";
import type { Producto } from "@/lib/tipos";
import { registrarClicWhatsApp } from "@/utils/whatsapp";

const POR_PAGINA = 9;

type Orden = "destacados" | "ofertas" | "menor-precio" | "mayor-precio";

const ORDENES: { valor: Orden; etiqueta: string }[] = [
  { valor: "destacados", etiqueta: "Destacados" },
  { valor: "ofertas", etiqueta: "Ofertas" },
  { valor: "menor-precio", etiqueta: "Menor precio" },
  { valor: "mayor-precio", etiqueta: "Mayor precio" },
];

const ORDEN_TALLAS = ["CH", "M", "G", "XG"];

type Props = {
  productos: Producto[];
  categorias: string[];
};

type FiltroActivo = {
  clave: string;
  texto: string;
  quitar: () => void;
};

export default function CatalogoExplorer({ productos, categorias }: Props) {
  const [consulta, setConsulta] = useState("");
  const [categoriaActiva, setCategoriaActiva] = useState("todas");
  const [orden, setOrden] = useState<Orden>("destacados");
  const [marcaActiva, setMarcaActiva] = useState("todas");
  const [precioMin, setPrecioMin] = useState("");
  const [precioMax, setPrecioMax] = useState("");
  const [tallaActiva, setTallaActiva] = useState("todas");
  const [colorActiva, setColorActiva] = useState("todas");
  const [soloDisponibles, setSoloDisponibles] = useState(false);
  const [soloOfertas, setSoloOfertas] = useState(false);
  const [pagina, setPagina] = useState(1);
  const [urlLeida, setUrlLeida] = useState(false);
  const [panelAbierto, setPanelAbierto] = useState(false);
  const inicioRef = useRef<HTMLDivElement>(null);

  const marcas = useMemo(
    () =>
      [...new Set(productos.map((producto) => producto.marca))].sort((a, b) =>
        a.localeCompare(b, "es"),
      ),
    [productos],
  );

  const tallas = useMemo(
    () =>
      [...new Set(productos.flatMap((producto) => producto.tallas ?? []))].sort(
        (a, b) => {
          const ia = ORDEN_TALLAS.indexOf(a);
          const ib = ORDEN_TALLAS.indexOf(b);
          if (ia !== -1 || ib !== -1) {
            return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
          }
          return a.localeCompare(b, "es");
        },
      ),
    [productos],
  );

  const colores = useMemo(
    () =>
      [...new Set(productos.flatMap((producto) => producto.colores ?? []))].sort(
        (a, b) => a.localeCompare(b, "es"),
      ),
    [productos],
  );

  // Lee los filtros desde la URL al entrar y cuando el usuario usa atrás/adelante.
  useEffect(() => {
    const aplicarParametros = () => {
      const params = new URLSearchParams(window.location.search);
      const esPrecio = (valor: string | null) =>
        valor !== null && /^\d+(\.\d+)?$/.test(valor) ? valor : "";

      setConsulta(params.get("q") ?? "");

      const categoria = params.get("categoria");
      setCategoriaActiva(
        categoria && categorias.includes(categoria) ? categoria : "todas",
      );

      const marca = params.get("marca");
      setMarcaActiva(marcas.includes(marca ?? "") ? (marca as string) : "todas");

      const ordenParam = params.get("orden");
      setOrden(
        ORDENES.some((opcion) => opcion.valor === ordenParam)
          ? (ordenParam as Orden)
          : "destacados",
      );

      setPrecioMin(esPrecio(params.get("min")));
      setPrecioMax(esPrecio(params.get("max")));

      const talla = params.get("talla");
      setTallaActiva(tallas.includes(talla ?? "") ? (talla as string) : "todas");
      const color = params.get("color");
      setColorActiva(colores.includes(color ?? "") ? (color as string) : "todas");

      setSoloDisponibles(params.get("solo") === "1");
      setSoloOfertas(params.get("ofertas") === "1");

      const paginaParam = Number.parseInt(params.get("pagina") ?? "", 10);
      setPagina(Number.isFinite(paginaParam) && paginaParam > 0 ? paginaParam : 1);
    };

    aplicarParametros();
    queueMicrotask(() => setUrlLeida(true));

    window.addEventListener("popstate", aplicarParametros);
    return () => window.removeEventListener("popstate", aplicarParametros);
  }, [categorias, marcas, tallas, colores]);

  type Excluir =
    | null
    | "categoria"
    | "marca"
    | "precio"
    | "talla"
    | "color"
    | "soloDisponibles"
    | "soloOfertas";

  // Filtro paramétrico: al calcular las opciones de un grupo se ignora ese
  // grupo para que solo aparezcan opciones con al menos una pieza posible.
  function cumpleFiltros(producto: Producto, excluir: Excluir): boolean {
    const min = precioMin === "" ? null : Number(precioMin);
    const max = precioMax === "" ? null : Number(precioMax);

    const coincideCategoria =
      excluir === "categoria" ||
      categoriaActiva === "todas" ||
      producto.categoria === categoriaActiva;
    const coincideMarca =
      excluir === "marca" || marcaActiva === "todas" || producto.marca === marcaActiva;
    const coincidePrecio =
      excluir === "precio" ||
      ((min === null || Number.isNaN(min) || producto.precio >= min) &&
        (max === null || Number.isNaN(max) || producto.precio <= max));
    const coincideTalla =
      excluir === "talla" ||
      tallaActiva === "todas" ||
      (producto.tallas ?? []).includes(tallaActiva);
    const coincideColor =
      excluir === "color" ||
      colorActiva === "todas" ||
      (producto.colores ?? []).includes(colorActiva);
    const coincideDisponibilidad =
      excluir === "soloDisponibles" ||
      !soloDisponibles ||
      esProductoDisponible(producto);
    const coincideOferta =
      excluir === "soloOfertas" || !soloOfertas || tieneOferta(producto);

    return (
      coincideCategoria &&
      coincideMarca &&
      coincidePrecio &&
      coincideTalla &&
      coincideColor &&
      coincideDisponibilidad &&
      coincideOferta &&
      coincideConBusqueda(producto, consulta)
    );
  }

  const productosFiltrados = productos.filter((producto) =>
    cumpleFiltros(producto, null),
  );

  // Opciones visibles de cada grupo: solo las que dejan al menos una pieza,
  // más la activa si la URL trae una combinación imposible (para poder quitarla).
  const paraCategorias = productos.filter((p) => cumpleFiltros(p, "categoria"));
  const paraMarcas = productos.filter((p) => cumpleFiltros(p, "marca"));
  const paraTallas = productos.filter((p) => cumpleFiltros(p, "talla"));
  const paraColores = productos.filter((p) => cumpleFiltros(p, "color"));
  const paraPrecio = productos.filter((p) => cumpleFiltros(p, "precio"));
  const paraDisponibles = productos.filter((p) =>
    cumpleFiltros(p, "soloDisponibles"),
  );
  const paraOfertas = productos.filter((p) => cumpleFiltros(p, "soloOfertas"));

  const categoriasVisibles = [
    ...new Set([
      ...(categoriaActiva !== "todas" ? [categoriaActiva] : []),
      ...categorias.filter((valor) =>
        paraCategorias.some((producto) => producto.categoria === valor),
      ),
    ]),
  ];
  const marcasVisibles = [
    ...new Set([
      ...(marcaActiva !== "todas" ? [marcaActiva] : []),
      ...marcas.filter((valor) =>
        paraMarcas.some((producto) => producto.marca === valor),
      ),
    ]),
  ];
  const tallasVisibles = [
    ...new Set([
      ...(tallaActiva !== "todas" ? [tallaActiva] : []),
      ...tallas.filter((valor) =>
        paraTallas.some((producto) => (producto.tallas ?? []).includes(valor)),
      ),
    ]),
  ];
  const coloresVisibles = [
    ...new Set([
      ...(colorActiva !== "todas" ? [colorActiva] : []),
      ...colores.filter((valor) =>
        paraColores.some((producto) => (producto.colores ?? []).includes(valor)),
      ),
    ]),
  ];

  const mostrarPrecio = paraPrecio.length > 0;
  const mostrarDisponibles =
    soloDisponibles ||
    paraDisponibles.some(
      (producto) => !esProductoDisponible(producto),
    );
  const mostrarOfertas =
    soloOfertas || paraOfertas.some((producto) => tieneOferta(producto));

  // El orden se aplica después de filtrar y antes de paginar.
  const productosOrdenados = useMemo(() => {
    const lista = [...productosFiltrados];

    switch (orden) {
      case "menor-precio":
        return lista.sort((a, b) => a.precio - b.precio);
      case "mayor-precio":
        return lista.sort((a, b) => b.precio - a.precio);
      case "ofertas":
        return lista.sort(
          (a, b) =>
            Number(tieneOferta(b)) - Number(tieneOferta(a)) ||
            Number(b.destacado ?? false) - Number(a.destacado ?? false),
        );
      default:
        // Destacados primero; el resto conserva el orden del catálogo.
        return lista.sort(
          (a, b) => Number(b.destacado ?? false) - Number(a.destacado ?? false),
        );
    }
  }, [productosFiltrados, orden]);

  const totalPaginas = Math.max(
    1,
    Math.ceil(productosOrdenados.length / POR_PAGINA),
  );
  const paginaActual = Math.min(pagina, totalPaginas);
  const inicio = (paginaActual - 1) * POR_PAGINA;
  const productosPagina = productosOrdenados.slice(inicio, inicio + POR_PAGINA);
  const fin = Math.min(inicio + POR_PAGINA, productosOrdenados.length);

  // Escribe los filtros en la URL (sin recargar) para que se puedan compartir.
  useEffect(() => {
    if (!urlLeida) return;

    const params = new URLSearchParams();
    if (consulta.trim()) params.set("q", consulta.trim());
    if (categoriaActiva !== "todas") params.set("categoria", categoriaActiva);
    if (marcaActiva !== "todas") params.set("marca", marcaActiva);
    if (orden !== "destacados") params.set("orden", orden);
    if (precioMin) params.set("min", precioMin);
    if (precioMax) params.set("max", precioMax);
    if (tallaActiva !== "todas") params.set("talla", tallaActiva);
    if (colorActiva !== "todas") params.set("color", colorActiva);
    if (soloDisponibles) params.set("solo", "1");
    if (soloOfertas) params.set("ofertas", "1");
    if (paginaActual > 1) params.set("pagina", String(paginaActual));

    const query = params.toString();
    const url = query
      ? `${window.location.pathname}?${query}`
      : window.location.pathname;
    window.history.replaceState(null, "", url);
  }, [
    urlLeida,
    consulta,
    categoriaActiva,
    marcaActiva,
    orden,
    precioMin,
    precioMax,
    tallaActiva,
    colorActiva,
    soloDisponibles,
    soloOfertas,
    paginaActual,
  ]);

  useEffect(() => {
    if (!panelAbierto) return;
    const cerrarConEscape = (evento: KeyboardEvent) => {
      if (evento.key === "Escape") setPanelAbierto(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", cerrarConEscape);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", cerrarConEscape);
    };
  }, [panelAbierto]);

  function cambiarConsulta(valor: string) {
    setConsulta(valor);
    setPagina(1);
  }

  function cambiarCategoria(valor: string) {
    setCategoriaActiva(valor);
    setPagina(1);
  }

  function cambiarMarca(valor: string) {
    setMarcaActiva(valor);
    setPagina(1);
  }

  function cambiarTalla(valor: string) {
    setTallaActiva(valor);
    setPagina(1);
  }

  function cambiarColor(valor: string) {
    setColorActiva(valor);
    setPagina(1);
  }

  function cambiarPrecioMin(valor: string) {
    setPrecioMin(valor);
    setPagina(1);
  }

  function cambiarPrecioMax(valor: string) {
    setPrecioMax(valor);
    setPagina(1);
  }

  function cambiarSoloDisponibles(valor: boolean) {
    setSoloDisponibles(valor);
    setPagina(1);
  }

  function cambiarSoloOfertas(valor: boolean) {
    setSoloOfertas(valor);
    setPagina(1);
  }

  function cambiarPagina(nueva: number) {
    setPagina(nueva);
    inicioRef.current?.scrollIntoView({
      behavior: comportamientoScroll(),
      block: "start",
    });
  }

  function cambiarOrden(nuevo: Orden) {
    setOrden(nuevo);
    setPagina(1);
  }

  function limpiarFiltros() {
    setConsulta("");
    setCategoriaActiva("todas");
    setMarcaActiva("todas");
    setPrecioMin("");
    setPrecioMax("");
    setTallaActiva("todas");
    setColorActiva("todas");
    setSoloDisponibles(false);
    setSoloOfertas(false);
    setOrden("destacados");
    setPagina(1);
  }

  const filtrosActivos: FiltroActivo[] = [];
  if (consulta.trim()) {
    filtrosActivos.push({
      clave: "q",
      texto: `“${consulta.trim()}”`,
      quitar: () => cambiarConsulta(""),
    });
  }
  if (categoriaActiva !== "todas") {
    filtrosActivos.push({
      clave: "categoria",
      texto: etiquetaCategoria(categoriaActiva),
      quitar: () => cambiarCategoria("todas"),
    });
  }
  if (marcaActiva !== "todas") {
    filtrosActivos.push({
      clave: "marca",
      texto: marcaActiva,
      quitar: () => cambiarMarca("todas"),
    });
  }
  if (precioMin || precioMax) {
    filtrosActivos.push({
      clave: "precio",
      texto: `$${precioMin || "0"} – ${precioMax ? `$${precioMax}` : "más"}`,
      quitar: () => {
        setPrecioMin("");
        setPrecioMax("");
        setPagina(1);
      },
    });
  }
  if (tallaActiva !== "todas") {
    filtrosActivos.push({
      clave: "talla",
      texto: `Talla ${tallaActiva}`,
      quitar: () => cambiarTalla("todas"),
    });
  }
  if (colorActiva !== "todas") {
    filtrosActivos.push({
      clave: "color",
      texto: colorActiva,
      quitar: () => cambiarColor("todas"),
    });
  }
  if (soloDisponibles) {
    filtrosActivos.push({
      clave: "solo",
      texto: "Solo disponibles",
      quitar: () => cambiarSoloDisponibles(false),
    });
  }
  if (soloOfertas) {
    filtrosActivos.push({
      clave: "ofertas",
      texto: "Solo ofertas",
      quitar: () => cambiarSoloOfertas(false),
    });
  }

  const terminoBusqueda = consulta.trim();

  const propsFiltros = {
    categorias: categoriasVisibles,
    marcas: marcasVisibles,
    tallas: tallasVisibles,
    colores: coloresVisibles,
    mostrarPrecio,
    mostrarDisponibles,
    mostrarOfertas,
    categoriaActiva,
    marcaActiva,
    tallaActiva,
    colorActiva,
    precioMin,
    precioMax,
    soloDisponibles,
    soloOfertas,
    hayFiltros: filtrosActivos.length > 0,
    onCategoria: cambiarCategoria,
    onMarca: cambiarMarca,
    onTalla: cambiarTalla,
    onColor: cambiarColor,
    onPrecioMin: cambiarPrecioMin,
    onPrecioMax: cambiarPrecioMax,
    onSoloDisponibles: cambiarSoloDisponibles,
    onSoloOfertas: cambiarSoloOfertas,
    onLimpiar: limpiarFiltros,
  };

  return (
    <div ref={inicioRef} className="scroll-mt-28">
      <div className="flex flex-col gap-3 border-b border-arena-oscura pb-4 sm:flex-row sm:items-center sm:justify-between">
        <SearchInput valor={consulta} onChange={cambiarConsulta} />
        <div className="flex flex-wrap items-center gap-3">
          <p
            className="text-sm text-piedra"
            aria-live="polite"
          >
            {productosFiltrados.length}{" "}
            {productosFiltrados.length === 1 ? "pieza" : "piezas"}
          </p>
          <button
            type="button"
            onClick={() => setPanelAbierto(true)}
            aria-expanded={panelAbierto}
            className="inline-flex items-center gap-2 border border-arena-oscura px-3.5 py-1.5 text-[11px] uppercase tracking-[0.12em] text-carbon transition hover:border-carbon lg:hidden"
          >
            Filtros
            {filtrosActivos.length > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center bg-carbon px-1 text-[10px] font-bold text-marfil">
                {filtrosActivos.length}
              </span>
            )}
          </button>
          <div className="flex items-center gap-2">
            <label
              htmlFor="orden-catalogo"
              className="text-sm text-piedra"
            >
              Ordenar por
            </label>
            <select
              id="orden-catalogo"
              value={orden}
              onChange={(evento) => cambiarOrden(evento.target.value as Orden)}
              className="border border-arena-oscura bg-marfil px-2.5 py-1.5 text-sm text-carbon transition hover:border-piedra focus:border-carbon focus:outline-none"
            >
              {ORDENES.map((opcion) => (
                <option key={opcion.valor} value={opcion.valor}>
                  {opcion.etiqueta}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {filtrosActivos.length > 0 && (
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {filtrosActivos.map((filtro) => (
            <button
              key={filtro.clave}
              type="button"
              onClick={filtro.quitar}
              aria-label={`Quitar filtro ${filtro.texto}`}
              className="inline-flex items-center gap-2 border border-arena-oscura bg-arena px-2.5 py-1 text-xs text-carbon transition hover:border-carbon"
            >
              <span aria-hidden="true">×</span>
              {filtro.texto}
            </button>
          ))}
          <button
            type="button"
            onClick={limpiarFiltros}
            className="border-b border-carbon pb-0.5 text-xs text-carbon transition hover:text-piedra"
          >
            Limpiar todo
          </button>
        </div>
      )}

      <div className="mt-8 grid gap-10 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-14">
        <aside className="hidden lg:block" aria-label="Filtros del catálogo">
          <div className="sticky top-28">
            <FiltrosCatalogo {...propsFiltros} />
          </div>
        </aside>

        <div>
          {productosFiltrados.length > 0 ? (
            <>
              <ProductGrid productos={productosPagina} columnas={3} />

              <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-arena-oscura pt-6 sm:flex-row">
                <p className="text-sm text-piedra">
                  Mostrando {inicio + 1}–{fin} de {productosFiltrados.length} piezas
                </p>
                <Pagination
                  pagina={paginaActual}
                  totalPaginas={totalPaginas}
                  onCambiar={cambiarPagina}
                />
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center gap-4 border border-dashed border-arena-oscura px-6 py-16 text-center">
              <p className="text-lg font-medium text-carbon">
                {terminoBusqueda
                  ? `No encontramos nada con «${terminoBusqueda}».`
                  : "No encontramos nada con eso."}
              </p>
              <p className="max-w-sm text-sm text-piedra">
                Prueba con otra palabra, quita algún filtro o pregúntanos si
                buscas algo en especial.
              </p>
              <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={limpiarFiltros}
                  className="bg-carbon px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-marfil transition hover:bg-piedra"
                >
                  Limpiar filtros
                </button>
                {terminoBusqueda && (
                  <a
                    href={urlWhatsApp(
                      `Hola, busco "${terminoBusqueda}" en el catálogo. ¿Tienen algo parecido?`,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => registrarClicWhatsApp({ origen: "general" })}
                    className="border border-arena-oscura px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-carbon transition hover:border-carbon"
                  >
                    Pregúntanos por WhatsApp
                  </a>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {panelAbierto && (
        <div className="fixed inset-0 z-90 lg:hidden">
          <div
            className="absolute inset-0 bg-black/30"
            onClick={() => setPanelAbierto(false)}
            aria-hidden="true"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Filtros del catálogo"
            className="absolute inset-y-0 left-0 flex w-[min(22rem,88vw)] flex-col bg-marfil"
          >
            <div className="flex items-center justify-between border-b border-arena-oscura px-5 py-4">
              <h2 className="text-xl font-light tracking-tight text-carbon">
                Filtros
              </h2>
              <button
                type="button"
                onClick={() => setPanelAbierto(false)}
                aria-label="Cerrar filtros"
                className="flex h-9 w-9 items-center justify-center text-carbon transition hover:text-piedra"
              >
                ✕
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-5 py-5">
              <FiltrosCatalogo {...propsFiltros} />
            </div>
            <div className="border-t border-arena-oscura p-5">
              <button
                type="button"
                onClick={() => setPanelAbierto(false)}
                className="w-full bg-carbon px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-marfil transition hover:bg-piedra"
              >
                Ver {productosFiltrados.length}{" "}
                {productosFiltrados.length === 1 ? "pieza" : "piezas"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
