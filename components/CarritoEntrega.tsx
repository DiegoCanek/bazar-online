"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import ListaCarrito from "@/components/ListaCarrito";
import { useCart } from "@/context/CartContext";
import { avisoEnvioGratis, config } from "@/lib/config";
import { precio } from "@/lib/formato";
import {
  generateWhatsAppLink,
  mensajePedidoWhatsApp,
  registrarClicWhatsApp,
} from "@/utils/whatsapp";

/** Página de entrega: resumen del pedido + formulario + envío por WhatsApp. */
export default function CarritoEntrega() {
  const { cart, cargado, totalPrice, updateQuantity, removeFromCart, clearCart } =
    useCart();

  // El formulario solo vive en memoria y viaja en el mensaje de WhatsApp.
  const [nombre, setNombre] = useState("");
  const [entrega, setEntrega] = useState<"" | "recoger" | "envio">("");
  const [ciudad, setCiudad] = useState("");
  const [notas, setNotas] = useState("");
  const [mostrarError, setMostrarError] = useState(false);
  const [pedidoEnviado, setPedidoEnviado] = useState(false);
  const [copiado, setCopiado] = useState(false);
  const temporizador = useRef<number | undefined>(undefined);

  useEffect(() => {
    return () => {
      if (temporizador.current !== undefined) {
        window.clearTimeout(temporizador.current);
      }
    };
  }, []);

  const itemCount = cart.reduce((total, item) => total + item.quantity, 0);
  const avisoEnvio = useMemo(
    () => avisoEnvioGratis(totalPrice),
    [totalPrice],
  );
  const datosValidos =
    entrega !== "" && (entrega === "recoger" || ciudad.trim() !== "");
  const mensajeError =
    entrega === ""
      ? "Elige cómo recibirás tu pedido."
      : entrega === "envio" && ciudad.trim() === ""
        ? "Escribe tu ciudad o zona para cotizar el envío."
        : "";
  const whatsappUrl = useMemo(
    () =>
      generateWhatsAppLink(
        cart,
        config.whatsapp,
        entrega
          ? { nombre, entrega, ciudad, notas }
          : undefined,
      ),
    [cart, nombre, entrega, ciudad, notas],
  );

  const copiarPedido = async () => {
    const texto = mensajePedidoWhatsApp(
      cart,
      datosValidos ? { nombre, entrega: entrega as "recoger" | "envio", ciudad, notas } : undefined,
    );

    try {
      await navigator.clipboard.writeText(texto);
    } catch {
      // Respaldo para navegadores sin Clipboard API.
      const campo = document.createElement("textarea");
      campo.value = texto;
      campo.style.position = "fixed";
      campo.style.opacity = "0";
      document.body.appendChild(campo);
      campo.select();
      document.execCommand("copy");
      document.body.removeChild(campo);
    }

    setPedidoEnviado(true);
    setCopiado(true);
    temporizador.current = window.setTimeout(() => setCopiado(false), 2500);
  };

  const claseEtiqueta = "mb-1.5 block text-sm text-piedra";
  const claseCampo =
    "w-full border border-arena-oscura bg-marfil px-3 py-2.5 text-sm text-carbon placeholder:text-piedra/70 focus:border-carbon focus:outline-none";

  if (!cargado) {
    return (
      <div className="mx-auto w-full max-w-6xl px-4 py-12 text-sm text-piedra sm:px-6">
        Cargando tu carrito…
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <section className="mx-auto w-full max-w-3xl px-4 py-14 text-center sm:px-6 lg:py-20">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-arena">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
            className="h-7 w-7 text-piedra"
          >
            <path
              d="M5 8h14l1 12H4L5 8Zm4 0V6a3 3 0 0 1 6 0v2"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <h1 className="mt-6 text-3xl font-light tracking-tight text-carbon sm:text-4xl">
          Tu carrito está vacío
        </h1>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-piedra">
          Explora el catálogo y elige las piezas que quieras llevar. Aquí
          prepararás tu pedido para confirmarlo por WhatsApp.
        </p>
        <Link
          href="/catalogo"
          className="mt-8 inline-flex min-h-12 items-center justify-center bg-carbon px-8 text-[11px] font-medium uppercase tracking-[0.16em] text-marfil transition hover:bg-piedra"
        >
          Explorar el catálogo
        </Link>
      </section>
    );
  }

  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:py-14">
      <header className="flex flex-wrap items-end justify-between gap-4 border-b border-arena-oscura pb-8">
        <div>
          <h1 className="text-3xl font-light tracking-tight text-carbon sm:text-4xl">
            Tu carrito
            <span className="ml-3 text-base font-normal text-piedra">
              ({itemCount} {itemCount === 1 ? "pieza" : "piezas"})
            </span>
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-piedra">
            Revisa tus piezas, elige cómo recibirlas y envía el pedido por WhatsApp.
          </p>
        </div>
        <Link
          href="/catalogo"
          className="border-b border-carbon pb-1 text-sm text-carbon transition hover:text-piedra"
        >
          Seguir explorando
        </Link>
      </header>

      <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-14">
        <div>
          <h2 className="text-xl font-light tracking-tight text-carbon sm:text-2xl">
            Tus piezas
          </h2>
          <div className="mt-2">
            <ListaCarrito
              cart={cart}
              updateQuantity={updateQuantity}
              removeFromCart={removeFromCart}
              grande
            />
          </div>
        </div>

        <div className="lg:sticky lg:top-28 lg:self-start">
          <div className="border border-arena-oscura bg-arena/40 p-5 sm:p-7">
            <h2 className="text-xl font-light tracking-tight text-carbon sm:text-2xl">
              Datos de entrega
            </h2>

            <div className="mt-5 flex items-center justify-between border-b border-arena-oscura pb-5">
              <span className="text-sm text-piedra">Total</span>
              <span className="text-xl font-semibold text-carbon">
                {precio(totalPrice)}
                <span className="ml-1 text-sm font-normal text-piedra">
                  MXN
                </span>
              </span>
            </div>
            <p className="mt-2 text-xs text-piedra">
              El envío y la disponibilidad se confirman por WhatsApp.
            </p>
            {avisoEnvio && (
              <p
                className={`mt-2 text-sm ${
                  avisoEnvio.alcanzado
                    ? "font-medium text-carbon"
                    : "text-piedra"
                }`}
              >
                {avisoEnvio.alcanzado
                  ? `Tu pedido alcanza envío gratis desde ${precio(avisoEnvio.minimo)}`
                  : `Te faltan ${precio(avisoEnvio.faltante)} para envío gratis desde ${precio(avisoEnvio.minimo)}`}
                <span className="font-normal text-piedra">
                  {" "}
                  · se confirma por WhatsApp
                </span>
              </p>
            )}

            <div className="mt-6 space-y-4">
              <div>
                <label htmlFor="carrito-nombre" className={claseEtiqueta}>
                  Nombre{" "}
                  <span className="font-normal text-piedra">
                    (opcional)
                  </span>
                </label>
                <input
                  id="carrito-nombre"
                  type="text"
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                  placeholder="Tu nombre"
                  autoComplete="name"
                  className={claseCampo}
                />
              </div>

              <div>
                <label htmlFor="carrito-entrega" className={claseEtiqueta}>
                  Entrega
                </label>
                <select
                  id="carrito-entrega"
                  value={entrega}
                  onChange={(e) => {
                    setEntrega(e.target.value as "" | "recoger" | "envio");
                    setMostrarError(false);
                  }}
                  aria-invalid={(mostrarError && entrega === "") || undefined}
                  className={claseCampo}
                >
                  <option value="">Elige una opción</option>
                  <option value="recoger">Recoger en tienda</option>
                  <option value="envio">Envío a domicilio</option>
                </select>
              </div>

              {entrega === "envio" && (
                <div>
                  <label htmlFor="carrito-ciudad" className={claseEtiqueta}>
                    Ciudad o zona
                  </label>
                  <input
                    id="carrito-ciudad"
                    type="text"
                    value={ciudad}
                    onChange={(e) => setCiudad(e.target.value)}
                    placeholder="Ej. Guadalajara, zona centro"
                    autoComplete="address-level2"
                    aria-invalid={
                      (mostrarError && ciudad.trim() === "") || undefined
                    }
                    className={claseCampo}
                  />
                </div>
              )}

              <div>
                <label htmlFor="carrito-notas" className={claseEtiqueta}>
                  Notas{" "}
                  <span className="font-normal text-piedra">
                    (opcional)
                  </span>
                </label>
                <input
                  id="carrito-notas"
                  type="text"
                  value={notas}
                  onChange={(e) => setNotas(e.target.value)}
                  placeholder="Ej. horario de entrega, referencias…"
                  className={claseCampo}
                />
              </div>

              {mostrarError && mensajeError && (
                <p role="alert" className="text-xs font-medium text-carbon">
                  {mensajeError}
                </p>
              )}
            </div>

            <a
              href={datosValidos ? whatsappUrl : "#"}
              aria-disabled={!datosValidos || undefined}
              onClick={(e) => {
                if (!datosValidos) {
                  e.preventDefault();
                  setMostrarError(true);
                } else {
                  setPedidoEnviado(true);
                  registrarClicWhatsApp({
                    origen: "carrito",
                    productoIds: cart.map((item) => String(item.id)),
                    codigos: cart
                      .map((item) => item.codigo)
                      .filter((codigo): codigo is string => Boolean(codigo)),
                  });
                }
              }}
              target="_blank"
              rel="noopener noreferrer"
              className={`mt-6 flex min-h-12 w-full items-center justify-center gap-2 px-4 text-center text-[11px] font-medium uppercase tracking-[0.15em] text-marfil transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-carbon ${
                datosValidos
                  ? "bg-carbon hover:bg-piedra"
                  : "cursor-not-allowed bg-carbon/60"
              }`}
            >
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-4 w-4">
                <path
                  d="M20 11.5a8.4 8.4 0 0 1-12.4 7.4L4 20l1.2-3.5A8.4 8.4 0 1 1 20 11.5Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
                <path
                  d="M9 8.5c.3 2 2 3.8 4 4.2l1-1 2 1c-.2 1.2-1 1.8-2.2 1.8-3.5-.2-6.3-3-6.5-6.5 0-1.2.6-2 1.8-2.2l1 2-1.1.7Z"
                  fill="currentColor"
                />
              </svg>
              Enviar pedido por WhatsApp
            </a>

            <button
              type="button"
              onClick={() => void copiarPedido()}
              className="mt-3 flex min-h-12 w-full items-center justify-center gap-2 border border-carbon px-4 text-[11px] font-medium uppercase tracking-[0.15em] text-carbon transition hover:bg-arena focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-carbon"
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
                <rect x="9" y="9" width="11" height="11" />
                <path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1" />
              </svg>
              {copiado ? "¡Pedido copiado!" : "Copiar pedido"}
            </button>
            <span aria-live="polite" className="sr-only">
              {copiado ? "Pedido copiado al portapapeles" : ""}
            </span>

            {pedidoEnviado && (
              <div
                aria-live="polite"
                className="mt-4 border border-arena-oscura bg-marfil px-4 py-3 text-center"
              >
                <p className="text-xs leading-relaxed text-piedra">
                  Si ya enviaste tu pedido, puedes vaciar el carrito para
                  empezar de nuevo.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    clearCart();
                    setPedidoEnviado(false);
                    setCopiado(false);
                    setNombre("");
                    setEntrega("");
                    setCiudad("");
                    setNotas("");
                    setMostrarError(false);
                  }}
                  className="mt-2 bg-carbon px-4 py-2 text-[11px] font-medium uppercase tracking-[0.14em] text-marfil transition hover:bg-piedra focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-carbon"
                >
                  Sí, vaciar carrito
                </button>
              </div>
            )}

            <p className="mt-4 text-center text-[11px] text-piedra">
              Estos datos no se guardan: solo viajan en el mensaje que tú envías.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
