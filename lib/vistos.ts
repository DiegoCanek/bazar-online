// Últimos productos vistos por el visitante: solo viven en su navegador
// (localStorage), igual que el carrito y los favoritos.

export const CLAVE_VISTOS = "bazar_vistos";
export const MAX_VISTOS = 12;

export function leerVistos(): string[] {
  try {
    const guardado = localStorage.getItem(CLAVE_VISTOS);
    if (!guardado) return [];
    const ids = JSON.parse(guardado) as unknown;
    return Array.isArray(ids)
      ? ids.filter((id): id is string => typeof id === "string")
      : [];
  } catch {
    return [];
  }
}

/** Registra un producto como el más reciente (sin duplicados). */
export function registrarVisto(id: string): void {
  const ids = [id, ...leerVistos().filter((item) => item !== id)].slice(
    0,
    MAX_VISTOS,
  );

  try {
    localStorage.setItem(CLAVE_VISTOS, JSON.stringify(ids));
  } catch {
    // El navegador puede bloquear localStorage; la lista simplemente no persiste.
  }
}
