/**
 * Ajusta automáticamente todas las fotos de public/images/home/ a los tamaños
 * que usa el home, sin cambiar los nombres de los archivos.
 *
 * - hero.webp            -> 1600 x 1000 (horizontal)
 * - resto de *.webp      -> 1000 x 1500 (vertical 2:3)
 *
 * Guarda una copia de los originales en public/images/home/_originales/
 * la primera vez que se ejecuta.
 */
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const root = process.cwd();
const sharp = createRequire(path.join(root, "package.json"))("sharp");
const home = path.join(root, "public", "images", "home");
const respaldo = path.join(home, "_originales");

if (!fs.existsSync(home)) {
  console.error("No se encontró la carpeta public/images/home");
  process.exit(1);
}

fs.mkdirSync(respaldo, { recursive: true });

const archivos = fs
  .readdirSync(home)
  .filter((f) => f.toLowerCase().endsWith(".webp"))
  .sort();

let ajustados = 0;
let omitidos = 0;

for (const archivo of archivos) {
  const ruta = path.join(home, archivo);
  const esHero = archivo.toLowerCase() === "hero.webp";
  const ancho = esHero ? 1600 : 1000;
  const alto = esHero ? 1000 : 1500;

  const antes = await sharp(ruta).metadata();
  if (antes.width === ancho && antes.height === alto) {
    omitidos++;
    continue;
  }

  const copia = path.join(respaldo, archivo);
  if (!fs.existsSync(copia)) {
    fs.copyFileSync(ruta, copia);
  }

  const buffer = await sharp(ruta)
    .rotate()
    .resize(ancho, alto, { fit: "cover", position: "centre" })
    .webp({ quality: 82 })
    .toBuffer();

  try {
    fs.writeFileSync(ruta, buffer);
  } catch (error) {
    console.error(
      `\nNo se pudo sobrescribir ${archivo}. Si OneDrive está sincronizando, ciérralo un momento y vuelve a ejecutar este archivo.`,
    );
    console.error(error.message);
    process.exit(1);
  }

  const kb = (buffer.length / 1024).toFixed(0);
  console.log(`${archivo}: ${antes.width}x${antes.height} -> ${ancho}x${alto} (${kb} KB)`);
  ajustados++;
}

console.log(`\nListo: ${ajustados} ajustadas, ${omitidos} ya estaban bien.`);
console.log("Tus originales quedaron en public/images/home/_originales/");
