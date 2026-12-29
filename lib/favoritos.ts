// Favoritos del visitante: solo viven en el navegador (localStorage),
// igual que el carrito. Ningún dato sale del dispositivo.

export const CLAVE_FAVORITOS = "bazar_favoritos";
export const EVENTO_FAVORITOS = "bazar-favoritos-cambio";

export function leerFavoritos(): string[] {
  try {
    const guardado = localStorage.getItem(CLAVE_FAVORITOS);
    if (!guardado) return [];
    const ids = JSON.parse(guardado) as unknown;
    return Array.isArray(ids)
      ? ids.filter((id): id is string => typeof id === "string")
      : [];
  } catch {
    return [];
  }
}

export function esFavorito(id: string): boolean {
  return leerFavoritos().includes(id);
}

/** Alterna el favorito y devuelve el nuevo estado (true = ahora es favorito). */
export function alternarFavorito(id: string): boolean {
  const ids = leerFavoritos();
  const existe = ids.includes(id);
  const nuevos = existe ? ids.filter((item) => item !== id) : [...ids, id];

  try {
    localStorage.setItem(CLAVE_FAVORITOS, JSON.stringify(nuevos));
  } catch {
    // El navegador puede bloquear localStorage; el botón simplemente no persiste.
  }
  window.dispatchEvent(new CustomEvent(EVENTO_FAVORITOS));
  return !existe;
}
