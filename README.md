# Bazar Online

Catálogo frontend de un bazar multi-marca (ropa, carteras, bolsas, mochilas, monederos, joyería y cosméticos), construido con **Next.js 16 (App Router)**, **TypeScript** y **Tailwind CSS v4**.

**Cómo funciona en una frase:** las piezas viven en `data/productos.json`, pero todo el acceso pasa por `lib/productos.ts` (funciones `async`), así que hoy es un sitio estático sin servidor y mañana puede conectarse a una API o base de datos **sin reescribir ninguna página**. Las compras no se cobran aquí: el cliente arma su carrito y confirma el pedido por **WhatsApp**.

---

## 1. Cómo correrlo

La forma fácil en Windows: doble clic a **`iniciar.cmd`** (instala dependencias si faltan y abre el servidor).

O desde la terminal, en la carpeta del proyecto:

```bash
npm install   # solo la primera vez
npm run dev
```

Abre **http://localhost:3000** · Para detenerlo: `Ctrl + C`

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Servidor de desarrollo con recarga automática al guardar |
| `npm run validar` | Revisa que el catálogo esté bien formado (ids, códigos, precios, imágenes, tallas, colores, stock) |
| `npm run build` | **Corre `npm run validar` primero** y luego genera la versión de producción; si el JSON tiene un error, el build se detiene |
| `npm start` | Sirve la versión compilada por `npm run build` |
| `npm run lint` | Revisa reglas de ESLint |

---

## 2. Mapa del proyecto

### Rutas (`app/`)

| Ruta | Qué muestra |
| --- | --- |
| `/` | Home: hero, categorías, selección de 10 piezas, marcas, vistos recientemente, Visítanos, “Cómo comprar” y preguntas clave |
| `/catalogo` | Catálogo completo con sidebar de filtros dinámicos, búsqueda y ordenamiento |
| `/ofertas` | Piezas con `precioAnterior` y su porcentaje de descuento |
| `/categoria/[tipo]` | Piezas de una categoría, con filtro instantáneo por marca sobre la foto |
| `/marcas` | Índice de todas las marcas con número de piezas |
| `/marca/[marca]` | Todas las piezas de una marca |
| `/producto/[id]` | Ficha individual: galería con zoom, variantes, stock, agregar al carrito, WhatsApp, favoritos y compartir |
| `/carrito` | Página de entrega: resumen editable, formulario, total, aviso de envío gratis y envío del pedido por WhatsApp |
| `/favoritos` | Piezas guardadas por el visitante en su navegador |
| `/contacto` | Atención por WhatsApp, dirección, horario y cómo llegar |
| `/preguntas-frecuentes` | 8 preguntas sobre pedidos, envíos, pagos, cambios y datos |
| `/politicas` | Condiciones de pedidos, precios, pagos, entregas y cambios |
| `/privacidad` | Aviso de privacidad: solo número de WhatsApp y mensajes |
| `/admin` | **Creado pero NO activo** (responde 404; ver sección 9) |
| `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest` | Generados automáticamente |

### Componentes y lógica

| Archivo | Función |
| --- | --- |
| `data/productos.json` | **El catálogo**: lista de productos |
| `data/productos.schema.json` | Contrato formal (JSON Schema) usado por el editor y la futura BD |
| `lib/productos.ts` | Única puerta de entrada a los datos; todas las funciones son `async` |
| `lib/tipos.ts` | Tipo `Producto` con todos los campos |
| `lib/formato.ts` | Precios, etiquetas de categoría, sinónimos de búsqueda, stock y variantes |
| `lib/config.ts` | Nombre, WhatsApp, dirección, horario, envío gratis y bandera del admin |
| `lib/seo.ts` | Open Graph, URLs absolutas y datos estructurados (JSON-LD) |
| `lib/faq.ts` | Fuente única de las preguntas frecuentes (home y página completa) |
| `lib/favoritos.ts`, `lib/vistos.ts`, `lib/movimiento.ts` | Favoritos, vistos recientemente y preferencia de movimiento reducido |
| `context/CartContext.tsx` | Estado del carrito, persistencia en `localStorage` y límites de stock |
| `context/CartOverlayContext.tsx` | Apertura/cierre del sidebar del carrito |
| `components/Navbar.tsx`, `Footer.tsx`, `NavLink.tsx` | Header de dos filas, footer y enlace activo |
| `components/BuscadorHeader.tsx` | Buscador del header (campo en escritorio, lupa en móvil) |
| `components/CatalogoExplorer.tsx`, `FiltrosCatalogo.tsx` | Filtros dinámicos, URL, búsqueda, orden, paginación y drawer móvil |
| `components/CategoriaExplorer.tsx` | Filtro por marca sin recarga en páginas de categoría |
| `components/ProductCard.tsx`, `ProductGrid.tsx`, `ProductImage.tsx` | Tarjeta editorial, grilla e imagen optimizada |
| `components/ProductGallery.tsx` | Galería con miniaturas y lightbox con zoom |
| `components/AgregarAlCarritoButton.tsx` | Selector de talla/color, guía de tallas, stock y botón de agregar |
| `components/CartControls.tsx`, `CartSidebar.tsx`, `ListaCarrito.tsx`, `CartDrawer.tsx` | Contador del header, sidebar rápido y líneas editables |
| `components/CarritoEntrega.tsx` | Formulario de entrega, mensaje de WhatsApp, “Copiar pedido” y vaciar |
| `components/WhatsAppButton.tsx`, `utils/whatsapp.ts` | Enlaces de WhatsApp, mensaje de pedido, aviso de reposición y métricas |
| `components/FavoritoButton.tsx`, `FavoritosExplorer.tsx` | Corazón y página de favoritos |
| `components/VistosRecientemente.tsx`, `RegistrarVista.tsx` | Historial de piezas vistas |
| `components/CategoriasCarrusel.tsx`, `ProductCarrusel.tsx`, `MarcasCarrusel.tsx` | Carruseles de la home |
| `components/CompartirProducto.tsx` | Compartir / copiar enlace del producto |
| `components/AvisoCompraWhatsApp.tsx` | Aviso emergente: las compras se confirman por WhatsApp |
| `app/api/whatsapp-click/route.ts` | Endpoint opcional y anónimo de métricas |
| `scripts/validar-catalogo.mjs` | Validador del JSON del catálogo |
| `public/images/` | Fotos de productos (`<categoria>/<id>.*`) y fotos del home (`home/`) |
| `public/icons/` | Iconos PNG para instalar la app (PWA) |

---

## 3. Cómo funciona cada cosa

### Catálogo y filtros (`/catalogo`)
- Sidebar fijo a la izquierda en escritorio; en móvil se abre con **“Filtros (N)”** como panel deslizante.
- **Filtros dinámicos:** cada opción se calcula con los demás filtros ya aplicados, así solo aparecen categorías, marcas, tallas y colores que llevan a al menos una pieza. Los grupos sin resultados se ocultan y la paginación nunca deja páginas vacías. La opción activa se conserva aunque el cruce dé cero, para poder quitarla.
- Hay búsqueda con **sinónimos**, filtro por categoría, marca, rango de precio, talla, color, “Solo disponibles” y “Solo ofertas”, más ordenamiento (Destacados, Ofertas, Menor/Mayor precio). 9 piezas por página.
- Todo se escribe en la URL (ej. `/catalogo?marca=Coach&min=300&solo=1`), por lo que se puede compartir y sobrevive a recargar o usar atrás/adelante.
- Si la búsqueda no encuentra nada, aparece **“Pregúntanos por WhatsApp”** con el término ya escrito en el mensaje.

### Búsqueda
- En escritorio el campo va en la primera fila del header; en móvil se abre con la lupa y envía a `/catalogo?q=…`.
- Busca en nombre, descripción, categoría, marca, código, tallas y colores. La lista de equivalencias (`SINONIMOS` en `lib/formato.ts`) hace que “bolso” encuentre bolsas y morrales, “billetera” carteras y monederos, “morral” mochilas, etc.

### Categorías y marcas
- **No hay listas manuales:** categorías y marcas se derivan de los productos. Si escribes una nueva `categoria` o `marca` en el JSON, aparece sola en menú, footer, catálogo, sitemap y sus páginas.
- En `/categoria/<tipo>` los chips son botones que filtran **sin recargar ni mover el scroll**, y muestran “Filtrar por marca:” y un botón sólido **“× Quitar filtro · Marca”**. Si la marca no tiene piezas en esa categoría, se muestra “No hay artículos de {Marca} en este momento”.
- `/marcas` lista todas las marcas con conteo; `/marca/<slug>` muestra sus piezas.
- La home tiene “Explora por marca” y el carrusel “Explora por categoría” (ambos generados desde los datos).

### Ficha de producto (`/producto/[id]`)
- Sin subtítulos encima del nombre: imagen a la izquierda, detalles a la derecha.
- **Galería:** miniaturas, contador `1/3` y zoom al tocar la foto principal (flechas, `Esc` y fondo cierran).
- **Variantes:** solo si el producto tiene `tallas` y/o `colores`. Las opciones agotadas salen tachadas y bloqueadas; se elige talla/color antes de agregar, y aparece **“Guía de tallas”** si hay tallas.
- **Stock:** por defecto 1 (pieza única). Muestra “Pieza única”, “Últimas piezas · Quedan N” o “Agotado”; en agotado el botón de agregar se deshabilita y queda el enlace **“Avísame si vuelve”** por WhatsApp.
- **Ofertas:** `precioAnterior` muestra el precio tachado y el badge `-XX%`.
- Acciones: **Agregar al carrito**, **Consultar por WhatsApp**, **Compartir**, **Copiar enlace** y **Agregar a favoritos**; debajo, acordeones de Detalles, Envío y Atención, y una grilla de piezas relacionadas.
- Cada ficha incluye datos estructurados JSON-LD tipo Producto (precio MXN, disponibilidad, marca, categoría y código como SKU) y URL canónica.

### Carrito y pedido por WhatsApp
- El recuadro `[ 🛍 N ]` del header abre el **sidebar rápido**: editar cantidades, eliminar piezas, subtotal, aviso de envío gratis y **“Continuar con la entrega”**.
- **`/carrito`** tiene dos columnas: tus piezas a la izquierda y **“Datos de entrega”** a la derecha (Nombre opcional, Entrega obligatoria: Recoger en tienda o Envío a domicilio, Ciudad o zona obligatoria si es envío, Notas opcional).
- El botón **“Enviar pedido por WhatsApp”** se activa hasta completar la entrega y arma un mensaje con cada pieza, su enlace absoluto `/producto/<id>`, variante, código, cantidades, subtotales, total y datos de entrega. Si `wa.me` no abre, **“Copiar pedido”** deja el mismo texto listo para pegar.
- Tras enviar o copiar aparece **“Sí, vaciar carrito”** para empezar de nuevo.
- El carrito se guarda solo en el navegador (`localStorage`, clave `bazar_cart`). El formulario **no se guarda** en ningún servidor: viaja únicamente en el mensaje que el usuario envía.
- **Envío gratis:** `envioGratisDesde` en `lib/config.ts` (ejemplo 1200 MXN; pon `0` para ocultar el aviso). Se anuncia en el carrito y se confirma por WhatsApp según el destino.

### Aviso emergente
- Al entrar por primera vez desde un navegador aparece el aviso **“Tus compras se realizan por WhatsApp”**: explica que no hay pago en línea, que se confirma disponibilidad/entrega/pago por WhatsApp y enlaza a “Cómo comprar”.
- Se cierra con **Entendido**, `Esc`, la ✕ o tocando el fondo, y se muestra **una sola vez por navegador** (`localStorage`, clave `bazar_aviso_whatsapp`). Si el navegador bloquea almacenamiento, se cierra solo en esa visita.

### Favoritos, vistos recientemente y ofertas
- **Favoritos:** corazón en tarjeta y botón en el detalle; se guardan en `/favoritos` (`localStorage`, clave `bazar_favoritos`). No se envían a ningún servidor y no entran al sitemap.
- **Vistos recientemente:** `localStorage` clave `bazar_vistos` (máx. 12); la home muestra la sección si hay visitas previas.
- **Ofertas:** `/ofertas` reúne las piezas con `precioAnterior`; también se puede filtrar en `/catalogo` con “Solo ofertas” o `?ofertas=1`.

### Home y other
- Hero con imagen fija `/images/home/hero.webp`, carruseles con flechas, “Visítanos” con mapa, dirección y enlaces, sección “Tu pedido en 3 pasos” (`/#como-comprar`) y 4 preguntas clave al final.
- **PWA instalable:** `app/manifest.ts` + iconos en `public/icons/` permiten agregarla a la pantalla de inicio en celular.
- **Movimiento reducido:** si el sistema del visitante pide menos animación, se desactivan transiciones y desplazamientos suaves (`lib/movimiento.ts`, `@media (prefers-reduced-motion: reduce)`).
- **Scroll al entrar:** al recargar cualquier página siempre se empieza arriba, con el título visible (`history.scrollRestoration = "manual"`).

---

## 4. Operar el catálogo (agregar, quitar, agotar)

Todo se edita en **`data/productos.json`**, una lista de objetos. Es recomendable hacer un respaldo (o commit en git) antes de cada cambio de temporada.

### Agregar un producto nuevo

1. **Guarda la foto** en `public/images/<categoria>/<id>.webp` (o `.jpg`/`.png`), cuadrada, ~1000×1000 px y ligera (100–200 KB en WebP).
2. **Agrega un bloque** al final de la lista en `data/productos.json` (con coma entre bloques, **sin coma en el último**):

```json
{
  "id": "tenis-lona-verde",
  "nombre": "Tenis de lona verde",
  "categoria": "ropa",
  "marca": "Adidas",
  "precio": 850,
  "imagen": "/images/ropa/tenis-lona-verde.webp",
  "descripcion": "Tenis ligeros de lona, cómodos para todos los días.",
  "codigo": "RO-005",
  "destacado": false
}
```

3. **Corre `npm run validar`** (o `npm run build`, que lo hace automáticamente). Si pasa, el producto aparece solo en catálogo, categoría, marca, ofertas si aplica, ficha individual y sitemap.

### Campos del producto

| Campo | Obligatorio | Qué poner |
| --- | --- | --- |
| `id` | Sí | Slug único en minúsculas, sin acentos ni espacios. Define `/producto/<id>` |
| `nombre` | Sí | Mayúscula inicial, estilo oración: `Blusa de lino arena` |
| `categoria` | Sí | Slug en minúsculas: `ropa`, `bolsas`, `mochilas`, `monederos`, `joyeria`, `cosmeticos`, `carteras`… |
| `marca` | Sí | Nombre canónico exacto, igual en todos sus productos: `Coach`, `L'Oréal` |
| `precio` | Sí | Número en MXN, sin `$` ni comas: `850` |
| `precioAnterior` | No | Precio original mayor a `precio`; muestra la oferta tachada y `-XX%` |
| `imagen` | Sí | Ruta desde `public`: `/images/<categoria>/<id>.webp` |
| `imagenes` | No | Fotos extra para la galería: `["/images/ropa/tenis-2.webp", "..."]` |
| `descripcion` | Sí | Texto corto y natural |
| `destacado` | No | `true` para que pueda salir en la selección del home |
| `codigo` | No | Único, prefijo de categoría + 3 dígitos (`RO-001`, `CA-002`…). Aparece en carrito y WhatsApp |
| `tallas` | No | `["CH", "M", "G", "XG"]`. Sin el campo, no se pide talla |
| `colores` | No | `["Arena", "Blanco"]`. Sin el campo, no se pide color |
| `stock` | No | **Por defecto 1 (pieza única)**; `0` = agotada; `2+` solo si hay repetidas. Limita el carrito |
| `stockVariantes` | No | Clave `"Talla|Color"` con entero: `{"M|Arena": 1, "G|Arena": 0}`. `0` = combinación agotada; las no listadas valen 1 |
| `disponible` | No | `false` marca la pieza como agotada (bloquea agregar y muestra “Avísame si vuelve”). Si se omite o es `true`, está disponible |

> **Piezas únicas:** en un bazar casi todo se vende una sola vez, así que no hace falta escribir `"stock": 1`. Cuando se venda, pon `"stock": 0` o `"disponible": false`.

### Quitar o agotar un producto

- **Quitar definitivamente:** borra su bloque del JSON (y sus fotos si ya no se usarán). La ficha pasa a 404, desaparece de categorías, marcas, catálogo y sitemap; favoritos y vistos recientemente simplemente ignoran el id faltante.
- **Solo marcarlo agotado temporalmente:** pon `"disponible": false` o `"stock": 0`. Se ve “Agotado”, no se puede agregar al carrito y aparece **“Avísame si vuelve”** por WhatsApp. Para reactivarlo, vuelve a `true`/`1`.

### Checklist para actualización semestral o por temporada

1. Haz copia del JSON actual (`data/productos.json`) o commit en git.
2. Sube las fotos nuevas a `public/images/<categoria>/<id>.webp` y reemplaza en `public/images/home/` las fotos del home manteniendo el mismo nombre (ver tabla abajo).
3. Agrega los bloques nuevos, quita los que ya no estarán y marca agotados los que se vendieron.
4. Corre `npm run validar`; corrige advertencias de nombres, códigos o rutas.
5. Corre `npm run build` y revisa la home, `/catalogo`, `/ofertas` y `/sitemap.xml`.
6. Publica y comparte el catálogo; si el número de WhatsApp cambió, actualízalo en `lib/config.ts`.

### Estándar de nombres

| Elemento | Regla | Ejemplo |
| --- | --- | --- |
| `id` | Minúsculas, guiones, único; define la URL | `blusa-lino-arena` |
| `nombre` | Mayúscula inicial, estilo oración | `Blusa de lino arena` |
| `categoria` / `marca` | Slug la categoría; nombre exacto la marca | `joyeria` / `Michael Kors` |
| `codigo` | Prefijo + 3 dígitos, único | `RO-001`, `BO-004` |
| `imagen` | `/images/<categoria>/<id>.<ext>` | `/images/ropa/blusa-lino-arena.webp` |
| `tallas` / `colores` | `CH, M, G, XG` / mayúscula inicial | `["M", "G"]` / `["Arena", "Rosa"]` |

Las listas oficiales están en `TALLAS_ESTANDAR` y `COLORES_ESTANDAR` (`lib/formato.ts`) y en `data/productos.schema.json`. Si agregas una talla o color, actualiza ambos y corre `npm run validar`.

### Marcas, categorías e imágenes

- **Marca nueva:** basta escribir el mismo nombre exacto en uno o más productos. Genera `/marcas`, `/marca/<slug>` y sus chips de categoría (`L'Oréal` → `/marca/loreal`).
- **Categoría nueva:** basta usarla en un producto. Aparece en menú, footer, catálogo y `/categoria/<slug>`. Si quieres acento en la etiqueta (`joyeria` → “Joyería”), agrégala en `ETIQUETAS` de `lib/formato.ts`.
- **Fotos de producto:** `public/images/<categoria>/`, referenciadas sin `public`. Los `.svg` incluidos son placeholders; reemplázalos por fotos reales.
- **Fotos del home:** carpeta exclusiva `public/images/home/`, `.webp` con nombres exactos. **Solo reemplaza el archivo con el mismo nombre**; no hay que tocar JSON ni código:

| Archivo | Dónde se ve |
| --- | --- |
| `hero.webp` | Imagen grande del inicio |
| `coleccion-01.webp` … `coleccion-10.webp` | Carrusel “Selección del bazar” (en ese orden de productos: vestido, cartera, bolsa tejida, mochila lona, monedero telar, collar ámbar, vela, camisa perla, bolsa canela, aretes gota) |
| `categoria-ropa.webp`, `categoria-carteras.webp`, `categoria-bolsas.webp`, `categoria-mochilas.webp`, `categoria-monederos.webp`, `categoria-joyeria.webp`, `categoria-cosmeticos.webp` | Tarjetas del carrusel de categorías y cabecera de cada `/categoria/<tipo>` |

> Si agregas una categoría nueva, crea también `public/images/home/categoria-<categoria>.webp`.

---

## 5. ¿Backend o no? (decisión de negocio)

**No hace falta decidirlo ahora para lanzar.** El sitio ya funciona como estático, sin costos de infraestructura, y la capa de datos está separada (`lib/productos.ts`) para migrar después sin tocar la interfaz.

| Momento | Cómo operar |
| --- | --- |
| **Hoy / cambios esporádicos** (por temporada o cada 6 meses) | Editar `data/productos.json` y subir fotos; correr `npm run validar` + build. Recomendado. |
| **Si el cliente edita seguido pero no quiere backend** | CMS ligero basado en Git o headless (Decap, Sanity, Notion) que escriba el mismo JSON/esquema. |
| **Cuando haya señales claras de backend** | Base de datos + `/admin` (Supabase/Neon): edición de precios/stock desde el celular, varios editores, registro de pedidos o descuento real de stock. |

**Regla práctica de volumen:** hasta **200–300 productos** con cambios poco frecuentes, el JSON estático funciona bien (build rápido, sitemap con margen de hasta 50 000 URLs). Para 200 fotos reales usa WebP/AVIF de 100–200 KB; si crece mucho, conviene storage/CDN externo. Más de 300 piezas o stock que cambia a diario: conviene migrar a BD/CMS.

---

## 6. Datos del negocio y variables de entorno

En `lib/config.ts`:

| Campo | Ejemplo |
| --- | --- |
| `nombre` | `"Bazar Online"` |
| `descripcion` | Texto del footer |
| `whatsapp` | `"5215512345678"` (con código de país, **solo dígitos**) |
| `ciudad`, `direccion`, `horario` | Datos del local y del mapa |
| `envioGratisDesde` | `1200` (MXN; `0` oculta el aviso) |
| `panelAdminActivo` | `false` (panel creado, apagado) |

El número de WhatsApp y el monto de envío gratis son **ejemplos**: cámbialos por los reales antes de publicar. **El único canal de contacto es WhatsApp**: no se muestra correo ni se piden datos de pago.

Variables de entorno opcionales:

| Variable | Para qué sirve |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Dominio público para sitemap y vista previa de WhatsApp/OG (ej. `https://tutienda.mx`). Sin ella se usa `http://localhost:3000`. |
| `WHATSAPP_METRICS_URL` | Destino del evento anónimo de clics a WhatsApp. Sin ella, `/api/whatsapp-click` no guarda nada (responde 204). |
| `WHATSAPP_METRICS_SECRET` | Opcional: token enviado como `Authorization: Bearer …` al webhook de métricas. |

---

## 7. SEO, privacidad y métricas

- `/sitemap.xml` y `/robots.txt` se generan solos desde `app/sitemap.ts` y `app/robots.ts` e incluyen home, catálogo, ofertas, marcas, categorías, productos y páginas informativas. `/carrito`, `/favoritos` y `/admin` quedan fuera.
- Open Graph + Twitter Card en todas las páginas principales; vista previa usando la foto principal de la home si la imagen del producto aún es SVG.
- JSON-LD: `Producto` en cada ficha, `BreadcrumbList`, `ItemList`, `FAQPage`. Canonical en las páginas principales.
- **Privacidad:** el sitio no tiene base de datos de clientes. Solo recibe el número y mensajes de WhatsApp; carrito, favoritos y vistos recientemente viven en el navegador del visitante. El formulario de entrega no se almacena.
- **Métricas opcionales:** los botones de WhatsApp de producto, reposición, búsqueda vacía y carrito avisan a `POST /api/whatsapp-click` con un evento anónimo (`tipo`, `origen`, `productoId`/`codigo` o listas del carrito); nunca incluye nombre, teléfono, IP ni user-agent.

---

## 8. Contrato de datos y migración a base de datos

`data/productos.schema.json` (JSON Schema draft 2020-12) es el contrato oficial; `.vscode/settings.json` lo asocia a `data/productos.json` para validación en el editor. **El formato sigue siendo una lista JSON.**

Mapeo natural a tablas cuando llegue la BD:

| Tabla | Columnas principales | Corresponde a |
| --- | --- | --- |
| `categorias` | `slug` (PK), `etiqueta` | `categoria` (etiquetas en `lib/formato.ts`) |
| `marcas` | `slug` (PK), `nombre` | `marca` |
| `productos` | `id` (PK), `nombre`, `categoria_id`, `marca_id`, `precio`, `precio_anterior`, `imagen`, `descripcion`, `destacado`, `disponible`, `codigo`, `stock` | Campos del producto |
| `producto_imagenes` | `producto_id`, `ruta`, `orden` | `imagenes[]` |
| `producto_variantes` | `producto_id`, `talla`, `color`, `stock` | `tallas`, `colores`, `stockVariantes` |

La API debe devolver la misma forma de `Producto`. Solo se cambia el cuerpo de `lib/productos.ts` (`getProductos`, `getProductoPorId`, `getCategorias`, `getMarcas`, `getProductosPorMarca`, `getMarcasConConteo`…), todas `async` desde hoy:

```ts
// hoy
return productos;

// mañana
const res = await fetch(`${process.env.API_URL}/productos`);
return res.json();
```

---

## 9. Panel de administración (creado, no activo)

- `app/admin/page.tsx` existe como esqueleto, pero mientras `panelAdminActivo: false` en `lib/config.ts` responde **404** y no aparece en menú, footer ni sitemap.
- Para activarlo más adelante: poner `panelAdminActivo: true` y construir ahí la edición de precios/disponibilidad, el registro de pedidos y el conteo de clics a WhatsApp.

---

## 10. Si algo no aparece

0. Corre `npm run validar`: delata ids/códigos repetidos, precios inválidos e imágenes inexistentes.
1. Revisa que el JSON esté bien formado (comillas dobles, comas entre bloques, sin coma final).
2. Confirma que el `id` no esté repetido y que la ruta de la imagen coincida con el archivo.
3. Si reemplazaste una foto del home con el mismo nombre y sigues viendo la anterior, recarga forzada (`Ctrl + F5`).
4. Corre `npm run build`: si hay error, señala archivo y línea.
