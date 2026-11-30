# CAT-04 · Confirmación masiva de carta

| Estado | Apps | Módulo | Fase | Depende de |
|---|---|---|---|---|
| 🔵 UI lista | erp | catalog | 4 · Crecimiento y analítica | CAT-03 |

## Objetivo

Revisar, corregir y aprobar el borrador extraído del PDF para guardarlo de una vez.

## Rutas y pantallas

- `/catalog/import` → `CatalogImportView` (paso 3: revisar; paso 4: listo)

## Criterios de aceptación

- [x] Lista editable agrupada por categoría (tarjetas en lugar de tabla, para que funcione a 360 px): nombre, descripción, precio y categoría; eliminar platos y categorías (con confirmación si tienen platos); agregar platos y categorías
- [x] Asignar cada categoría del PDF a una existente ("Agregar a «Entradas»") o crearla como nueva; se preselecciona la existente cuando el nombre coincide
- [x] Resaltar filas inválidas antes de confirmar. Bloquean: sin nombre, sin precio, precio mayor a S/ 9,999.99, nombre o descripción demasiado largos y categoría nueva sin nombre. Solo avisan: plato repetido en el PDF o ya existente en la carta. Filtro "Ver solo los por revisar"
- [x] Vista de **grilla** por defecto (tarjetas compactas con nombre, precio y estado "Corregir"/"Revisar"; al tocarlas se editan en un diálogo) o **lista** (edición en línea) para revisar cartas de 100+ platos. La preferencia se guarda en la cookie `mitay-menu-import-view-mode` y se lee en el servidor
- [x] Confirmación en lote con estado "Guardando…" y resumen ("Agregamos 10 platos en 4 categorías…"). Por ahora el guardado se simula

## Cómo

- `core/catalog/domain/menuImport.ts`: `validateMenuDraft` (devuelve códigos; la UI los traduce en `menuImportMessages.ts`), `isDishIssueBlocking`, `toMenuImportCommand` (arma el cuerpo de `POST /catalog/import/confirm`) y `summarizeMenuImport`.
- Pantalla en `apps/erp/src/modules/catalog/presentation/catalog-import/`: `useMenuImport` maneja los pasos (`upload → analyzing → review → done`) y la edición del borrador; sections `MenuUploadSection`, `MenuAnalyzingSection`, `MenuReviewSection`, `MenuReviewActionsSection` y `MenuImportDoneSection`; components `DraftCategoryCard`, `DraftDishRow` (lista), `DraftDishTile` + `DraftDishDialog` (grilla) y `DraftDishFields` (campos compartidos por la fila y el diálogo). Un precio válido se guarda mientras se escribe, así no se pierde si el diálogo se cierra con Escape.
- El precio se escribe como en el formulario del plato (`12`, `12.5` o `12,50`) y se valida con `dishPriceSchema` al salir del campo.

## Contrato API (propuesto, acordar con backend)

| Método | Ruta | Uso |
|---|---|---|
| POST | `/catalog/import/confirm` | Guarda los platos aprobados en lote. Cuerpo: `MenuImportCommand` = `{ categories: [{ existingCategoryId \| null, name, dishes: [{ name, description \| null, priceCents }] }] }` |
