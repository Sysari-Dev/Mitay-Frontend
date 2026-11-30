# CAT-03 · Extractor de cartas en PDF

| Estado | Apps | Módulo | Fase | Depende de |
|---|---|---|---|---|
| 🔵 UI lista | erp | catalog | 4 · Crecimiento y analítica | CAT-01 |

## Objetivo

Subir la carta en PDF y obtener un borrador estructurado de categorías y platos sin tipearlos a mano.

## Rutas y pantallas

- `/catalog/import` → `CatalogImportView` (paso 1: subir; paso 2: analizando). Se entra con el botón **Subir carta** junto a "Nuevo plato" en `/catalog`.

## Criterios de aceptación

- [x] Zona para arrastrar PDF, límite de tamaño y validación de tipo (solo PDF: tipo `application/pdf` o extensión `.pdf`, firma `%PDF-` en los primeros bytes, hasta 10 MB y 20 páginas)
- [x] Progreso del análisis por página ("Leyendo página 2 de 4…") y estado "Analizando tu carta…", con opción de cancelar
- [x] Errores claros si el PDF no se puede leer: no es PDF, dañado, con contraseña, demasiadas páginas, escaneado (sin capa de texto) o sin platos detectados
- [x] El borrador devuelto pasa a la revisión de CAT-04

## Cómo

**Decisión (2026-11-30):** mientras no exista el endpoint, el análisis se hace **en el navegador** y solo para **PDF digital** (con capa de texto: exportados desde Canva, Word, etc.). Sin OCR: los PDF escaneados o fotos se rechazan con un mensaje que invita a agregar los platos a mano. Nada sale del dispositivo hasta que el usuario confirma (CAT-04).

- **Dominio puro** `core/catalog/domain/menuImport.ts`: `validateMenuPdfFile`, `hasPdfSignature`, `parsePriceText` y `parseMenuPages`, que convierte los fragmentos de texto (texto, posición y tamaño de letra) en un `MenuDraft`:
  - agrupa los fragmentos en filas por su posición vertical y separa los bloques por los espacios grandes; los puntos guía (`.....`) se eliminan;
  - un bloque que solo es precio (`S/ 25.00`, `S/.12`, `18`, `7,50`) se une al nombre de su izquierda o al de la fila anterior;
  - si una cuarta parte de las filas tiene texto a ambos lados del centro, la página se lee como dos columnas;
  - una **categoría** es una línea sin precio con letra 20 % mayor que la de los platos o en MAYÚSCULAS (hasta 40 caracteres); una **descripción** es una línea sin precio que sigue a un plato (letra menor, empieza en minúscula, es larga o la carta tiene precios);
  - se descartan teléfonos, URLs, correos y números de página; los platos antes de la primera categoría van a "Otros"; las categorías repetidas se unen y las que coinciden con una existente (sin tildes ni mayúsculas) se enlazan a ella.
- **Aplicación** `core/catalog/application/importMenuFromPdf.ts`: caso de uso `importMenuFromPdf` con el puerto `MenuPdfReader` y el error `MenuPdfReadError` (`unreadable`, `encrypted`, `too-many-pages`). Devuelve `{ ok: true, draft }` o `{ ok: false, reason }`.
- **Infraestructura en la app** `apps/erp/src/modules/catalog/infrastructure/pdfJsMenuReader.ts`: adaptador del puerto con `pdfjs-dist`, cargado con `import()` solo al subir un archivo y con su worker (`new Worker(new URL('pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url))`), así la pantalla no se congela.
  - **Excepción de arquitectura aprobada:** las apps solo tenían `presentation/`; se agrega `apps/<app>/src/modules/<module>/infrastructure/` para adaptadores que **necesitan el navegador** (DOM, Web Workers) y por eso no pueden vivir en `packages/core` (sin DOM). Implementan puertos de `core/<module>/application`; la presentación los inyecta al llamar el caso de uso.
  - Cuando exista `POST /catalog/import`, se agrega un adaptador HTTP en `core/catalog/infrastructure` que implemente el mismo contrato y se reemplaza en `useMenuImport`, sin cambiar la UI.
- `FileDropzone` genérico en `@mitay/ui/organisms/file-dropzone`.
- Dependencia nueva (catalog): `pdfjs-dist` `^6.5.438`, solo en `apps/erp`.

## Contrato API (propuesto, acordar con backend)

| Método | Ruta | Uso |
|---|---|---|
| POST | `/catalog/import` | Recibe PDF (multipart) y devuelve borrador JSON (reemplazará el análisis local) |

## Fuera de alcance

- Fotos de carta y PDF escaneados (OCR). Opción B evaluada: `tesseract.js` en el navegador; se pospone por peso (varios MB) y velocidad en celulares.
- Imágenes de los platos dentro del PDF.
- Varios precios por plato (personal/familiar): se toma el último.
