import { NextResponse } from "next/server";

const ORIGENES_PERMITIDOS = new Set([
  "detalle",
  "tarjeta",
  "reposicion",
  "carrito",
  "general",
]);

function texto(v: unknown, max = 48): string | undefined {
  if (typeof v !== "string") return undefined;
  const limpio = v.trim().slice(0, max);
  return limpio || undefined;
}

function listaTexto(v: unknown, maxItems = 20): string[] {
  if (!Array.isArray(v)) return [];
  return v
    .map((item) => texto(item, 48))
    .filter((item): item is string => Boolean(item))
    .slice(0, maxItems);
}

/**
 * Medición opcional de clics a WhatsApp.
 *
 * Sin configuración no guarda nada (204). Si defines WHATSAPP_METRICS_URL
 * en producción, reenvía un evento anónimo a esa URL (webhook/analítica):
 * solo pieza u origen del clic, sin nombre, teléfono, IP ni user-agent.
 */
export async function POST(request: Request) {
  let cuerpo: unknown;
  try {
    cuerpo = await request.json();
  } catch {
    return NextResponse.json({ error: "JSON inválido" }, { status: 400 });
  }

  const datos = (cuerpo ?? {}) as Record<string, unknown>;
  const origenRaw = texto(datos.origen, 24);
  const origen = origenRaw && ORIGENES_PERMITIDOS.has(origenRaw) ? origenRaw : "general";

  const evento = {
    tipo: "clic_whatsapp",
    origen,
    productoId: texto(datos.productoId),
    codigo: texto(datos.codigo),
    productoIds: listaTexto(datos.productoIds),
    codigos: listaTexto(datos.codigos),
  };

  const destino = process.env.WHATSAPP_METRICS_URL;
  if (!destino) {
    return new NextResponse(null, { status: 204 });
  }

  const secreto = process.env.WHATSAPP_METRICS_SECRET;
  try {
    await fetch(destino, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(secreto ? { Authorization: `Bearer ${secreto}` } : {}),
      },
      body: JSON.stringify(evento),
      signal: AbortSignal.timeout(2000),
    });
    return new NextResponse(null, { status: 204 });
  } catch {
    return NextResponse.json({ error: "No se pudo registrar" }, { status: 502 });
  }
}
