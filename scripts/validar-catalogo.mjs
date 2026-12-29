import fs from "node:fs";
import path from "node:path";

const raiz = process.cwd();
const archivoJson = path.join(raiz, "data", "productos.json");
const carpetaPublic = path.join(raiz, "public");

const TALLAS_ESTANDAR = new Set(["CH", "M", "G", "XG"]);
const COLORES_ESTANDAR = new Set([
  "Arena",
  "Azul cielo",
  "Blanco",
  "Café",
  "Crema",
  "Crudo",
  "Gris",
  "Oliva",
  "Perla",
  "Rosa",
  "Terracota",
]);

/** Prefijo de código recomendado según la categoría (mochilas y monederos se distinguen). */
const PREFIJOS_CATEGORIA = {
  ropa: "RO",
  carteras: "CA",
  bolsas: "BO",
  mochilas: "MO",
  monederos: "MN",
  joyeria: "JO",
  cosmeticos: "CO",
};

function prefijoCategoria(categoria) {
  return PREFIJOS_CATEGORIA[categoria] ?? null;
}

const errores = [];
const advertencias = [];

function revisarImagen(ruta, donde) {
  if (typeof ruta !== "string" || ruta.trim() === "") {
    errores.push(`${donde}: la imagen debe ser texto no vacío.`);
    return;
  }

  if (/^https?:\/\//i.test(ruta)) {
    try {
      new URL(ruta);
    } catch {
      errores.push(`${donde}: la URL de imagen no es válida: ${ruta}`);
    }
    return;
  }

  if (!ruta.startsWith("/")) {
    errores.push(
      `${donde}: la imagen local debe empezar con "/images/...": ${ruta}`,
    );
    return;
  }

  const rutaArchivo = path.join(carpetaPublic, decodeURIComponent(ruta));
  if (!fs.existsSync(rutaArchivo)) {
    errores.push(`${donde}: no existe el archivo public${ruta}`);
  }
}

function revisarLista(valor, campo, donde) {
  if (valor === undefined) return;

  if (!Array.isArray(valor) || valor.length === 0) {
    errores.push(`${donde}: "${campo}" debe ser una lista con al menos un elemento.`);
    return;
  }

  const vistos = new Set();
  for (const item of valor) {
    if (typeof item !== "string" || item.trim() === "") {
      errores.push(`${donde}: cada elemento de "${campo}" debe ser texto no vacío.`);
      return;
    }
    const clave = item.trim().toLowerCase();
    if (vistos.has(clave)) {
      errores.push(`${donde}: "${campo}" repite el valor "${item.trim()}".`);
    }
    vistos.add(clave);
  }
}

let productos;
try {
  productos = JSON.parse(fs.readFileSync(archivoJson, "utf8"));
} catch (error) {
  console.error(`No se pudo leer ${archivoJson}: ${error.message}`);
  process.exit(1);
}

if (!Array.isArray(productos) || productos.length === 0) {
  console.error("data/productos.json debe ser una lista con al menos un producto.");
  process.exit(1);
}

const ids = new Map();
const codigos = new Map();

productos.forEach((producto, indice) => {
  const nombreVisible =
    typeof producto?.id === "string" && producto.id.trim()
      ? producto.id.trim()
      : `producto ${indice + 1}`;
  const donde = `"${nombreVisible}"`;

  if (!producto || typeof producto !== "object" || Array.isArray(producto)) {
    errores.push(`El elemento ${indice + 1} no es un objeto de producto.`);
    return;
  }

  for (const campo of ["id", "nombre", "categoria", "marca", "imagen", "descripcion"]) {
    if (typeof producto[campo] !== "string" || producto[campo].trim() === "") {
      errores.push(`${donde}: falta el campo obligatorio "${campo}" (texto no vacío).`);
    }
  }

  if (typeof producto.nombre === "string" && producto.nombre.trim()) {
    if (!/^[A-ZÁÉÍÓÚÑÜ]/.test(producto.nombre.trim())) {
      advertencias.push(
        `${donde}: el nombre "${producto.nombre}" debería empezar con mayúscula (estilo oración).`,
      );
    }
  }

  if (typeof producto.id === "string" && producto.id.trim()) {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(producto.id)) {
      errores.push(
        `${donde}: el id debe ir en minúsculas, sin acentos ni espacios, ej. "tenis-lona-verde".`,
      );
    }
    if (ids.has(producto.id)) {
      errores.push(`${donde}: el id está repetido (también lo usa "${ids.get(producto.id)}").`);
    } else {
      ids.set(producto.id, nombreVisible);
    }
  }

  if (typeof producto.categoria === "string" && producto.categoria.trim() !== "") {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(producto.categoria)) {
      errores.push(
        `${donde}: la categoria debe ir en minúsculas sin acentos, ej. "ropa" o "joyeria".`,
      );
    }
  }

  if (
    typeof producto.precio !== "number" ||
    !Number.isFinite(producto.precio) ||
    producto.precio <= 0
  ) {
    errores.push(`${donde}: el precio debe ser un número mayor que 0, sin $ ni comas.`);
  }

  if (producto.precioAnterior !== undefined) {
    if (
      typeof producto.precioAnterior !== "number" ||
      !Number.isFinite(producto.precioAnterior) ||
      producto.precioAnterior <= producto.precio
    ) {
      errores.push(
        `${donde}: "precioAnterior" debe ser un número mayor que "precio" para mostrar la oferta.`,
      );
    }
  }

  revisarImagen(producto.imagen, donde);
  if (
    typeof producto.imagen === "string" &&
    producto.imagen.startsWith("/images/") &&
    typeof producto.id === "string" &&
    producto.id.trim()
  ) {
    const archivo = path.basename(producto.imagen);
    if (!archivo.startsWith(`${producto.id}.`)) {
      advertencias.push(
        `${donde}: el archivo de imagen "${archivo}" debería llamarse "${producto.id}.<ext>" para mantener el estándar.`,
      );
    }
  }

  if (producto.imagenes !== undefined) {
    if (!Array.isArray(producto.imagenes)) {
      errores.push(`${donde}: "imagenes" debe ser una lista de rutas.`);
    } else {
      producto.imagenes.forEach((ruta, i) =>
        revisarImagen(ruta, `${donde} (imagenes[${i}])`),
      );
    }
  }

  for (const campo of ["destacado", "disponible"]) {
    if (producto[campo] !== undefined && typeof producto[campo] !== "boolean") {
      errores.push(`${donde}: "${campo}" debe ser true o false.`);
    }
  }

  if (
    producto.stock !== undefined &&
    (typeof producto.stock !== "number" ||
      !Number.isInteger(producto.stock) ||
      producto.stock < 0)
  ) {
    errores.push(`${donde}: "stock" debe ser un entero mayor o igual a 0 (por defecto 1).`);
  }

  if (producto.codigo === undefined) {
    advertencias.push(`${donde}: no tiene codigo interno; se recomienda asignarle uno único.`);
  } else if (typeof producto.codigo !== "string" || producto.codigo.trim() === "") {
    errores.push(`${donde}: el codigo debe ser texto no vacío, ej. "RO-001".`);
  } else {
    if (!/^[A-Z]{2,3}-\d{3}$/.test(producto.codigo)) {
      advertencias.push(
        `${donde}: el codigo "${producto.codigo}" no sigue el estándar PREFIJO-000 (ej. RO-001), pero se respeta.`,
      );
    } else {
      const prefijo = prefijoCategoria(producto.categoria);
      if (prefijo && !producto.codigo.startsWith(`${prefijo}-`)) {
        advertencias.push(
          `${donde}: el codigo "${producto.codigo}" no empieza por el prefijo de "${producto.categoria}" (${prefijo}-).`,
        );
      }
    }
    const clave = producto.codigo.trim().toUpperCase();
    if (codigos.has(clave)) {
      errores.push(`${donde}: el codigo ${producto.codigo} está repetido.`);
    } else {
      codigos.set(clave, nombreVisible);
    }
  }

  revisarLista(producto.tallas, "tallas", donde);
  revisarLista(producto.colores, "colores", donde);

  if (Array.isArray(producto.tallas)) {
    for (const talla of producto.tallas) {
      if (typeof talla === "string" && !TALLAS_ESTANDAR.has(talla)) {
        advertencias.push(
          `${donde}: la talla "${talla}" no está en el estándar (${[...TALLAS_ESTANDAR].join(", ")}); agrégala a lib/formato.ts y a data/productos.schema.json si es definitiva.`,
        );
      }
    }
  }
  if (Array.isArray(producto.colores)) {
    for (const color of producto.colores) {
      if (typeof color === "string" && !COLORES_ESTANDAR.has(color)) {
        advertencias.push(
          `${donde}: el color "${color}" no está en el estándar (${[...COLORES_ESTANDAR].join(", ")}); agrégalo a lib/formato.ts y a data/productos.schema.json si es definitivo.`,
        );
      }
    }
  }

  if (producto.stockVariantes !== undefined) {
    if (
      !producto.stockVariantes ||
      typeof producto.stockVariantes !== "object" ||
      Array.isArray(producto.stockVariantes)
    ) {
      errores.push(
        `${donde}: "stockVariantes" debe ser un objeto con claves "Talla|Color" y cantidades.`,
      );
    } else {
      const tallas = new Set(producto.tallas ?? []);
      const colores = new Set(producto.colores ?? []);
      for (const [clave, cantidad] of Object.entries(producto.stockVariantes)) {
        const partes = clave.split("|");
        if (partes.length !== 2 || !/^[^|]*\|[^|]*$/.test(clave)) {
          errores.push(
            `${donde}: la clave de stock "${clave}" debe tener el formato "Talla|Color" (ej. "M|Arena", "M|").`,
          );
          continue;
        }
        const [talla, color] = partes;
        if (talla && tallas.size > 0 && !tallas.has(talla)) {
          errores.push(`${donde}: la talla "${talla}" de stock no está en "tallas".`);
        }
        if (color && colores.size > 0 && !colores.has(color)) {
          errores.push(`${donde}: el color "${color}" de stock no está en "colores".`);
        }
        if (
          typeof cantidad !== "number" ||
          !Number.isInteger(cantidad) ||
          cantidad < 0
        ) {
          errores.push(
            `${donde}: la existencia de "${clave}" debe ser un entero mayor o igual a 0.`,
          );
        } else if (cantidad > 1) {
          advertencias.push(
            `${donde}: la variante "${clave}" tiene stock ${cantidad}; por defecto cada pieza es única (stock 1).`,
          );
        }
      }
      if (Object.values(producto.stockVariantes).every((n) => n === 0)) {
        advertencias.push(
          `${donde}: todas las variantes tienen stock 0; conviene marcar "disponible": false.`,
        );
      }
    }
  }
});

if (advertencias.length > 0) {
  console.warn(`Advertencias (${advertencias.length}):`);
  for (const aviso of advertencias) console.warn(`- ${aviso}`);
}

if (errores.length > 0) {
  console.error(`\nLa validación encontró ${errores.length} error(es):`);
  for (const error of errores) console.error(`- ${error}`);
  process.exit(1);
}

console.log(
  `Catálogo válido: ${productos.length} productos, ${ids.size} ids únicos y ${codigos.size} códigos revisados.`,
);
