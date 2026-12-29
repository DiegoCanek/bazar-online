import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { config } from "@/lib/config";

export const metadata: Metadata = {
  title: "Panel de administración",
  robots: { index: false, follow: false },
};

/**
 * Ruta del futuro panel de administración (paso 7).
 * Creada pero apagada: mientras `config.panelAdminActivo` sea false,
 * responde 404 como cualquier página inexistente. No se enlaza desde
 * el menú, el footer ni el sitemap.
 */
export default function AdminPage() {
  if (!config.panelAdminActivo) {
    notFound();
  }

  return (
    <section className="mx-auto w-full max-w-3xl px-4 py-16 sm:px-6">
      <h1 className="text-2xl font-light tracking-tight text-carbon">
        Panel de administración
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-piedra">
        Módulo creado pero aún sin funciones. Aquí irá el panel para editar
        precios, disponibilidad y ver pedidos.
      </p>
    </section>
  );
}
