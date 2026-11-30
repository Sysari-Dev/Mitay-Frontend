# CAT-05 · Publicación de eventos y campañas

| Estado | Apps | Módulo | Fase | Depende de |
|---|---|---|---|---|
| 🔵 UI lista | erp | campaigns | 4 · Crecimiento y analítica | CAT-01, REST-02 |

## Objetivo

Anunciar promociones o eventos temporales (Halloween, aniversario) con imagen y fecha de fin automática. En la app se muestran como **banners horizontales publicitarios** (3:1) y, donde haga falta, en versión cuadrada (1:1).

## Rutas y pantallas

- `/campaigns` → `CampaignsView` (grilla de tarjetas con filtros Todas / Activas / Programadas / Vencidas)
- `/campaigns/new` y `/campaigns/[id]` → `CampaignFormView` (`?from=<id>` crea una copia: "Duplicar" o "Repetir campaña")

## Criterios de aceptación

- [x] Campos: título del evento (3–60), descripción opcional (hasta 200), **banner horizontal 3:1 obligatorio** (ej. 1200 × 400 px), **versión cuadrada 1:1 opcional** (si falta, se recorta el banner), ambas JPG/PNG/WebP hasta 5 MB; fecha de inicio y de fin (inclusive, hora de Perú)
- [x] Formulario directo: sin títulos ni descripciones de sección; los textos al usuario hablan de "evento" y de "público"
- [x] Estado calculado: Programada, Activa, Vencida (`getCampaignStatus`), con texto de tiempo ("Termina hoy", "Quedan 3 días", "Empieza en 10 días", "Terminó ayer")
- [x] Las vencidas se ocultan del público automáticamente (`isCampaignVisibleToPublic`: solo las activas); cada tarjeta dice "Visible para el público" u "Oculta para el público"
- [x] Atajos de fechas: Solo hoy, Fin de semana, 7, 15 y 30 días; resumen de cuándo se publica y se oculta; vista previa del banner y de la versión cuadrada
- [x] Acciones: editar (no las vencidas), duplicar, repetir una vencida con la misma duración desde hoy, finalizar ahora (con confirmación) y eliminar (con confirmación)
- [x] Validaciones: fin igual o posterior al inicio, fin no anterior a hoy y duración máxima de 90 días (una campaña es temporal)
- [x] Estados de carga, vacío ("Anuncia tu primera campaña"), filtro sin resultados y error (`?state=`)

## Cómo

- Módulo propio `core/campaigns` (según la [guía de arquitectura](../../docs/guides/architecture.md#4-módulos), no `core/catalog`): `getCampaignStatus`, `getCampaignTiming`, `isCampaignVisibleToPublic`, `sortCampaigns` (activas por fin más próximo, luego programadas, luego vencidas más recientes), `filterCampaignsByStatus`, `countCampaignsByStatus`, `endCampaignNow`, `getCampaignDatePresets`, `createCampaignFormSchema(today)` y `validateCampaignImage`.
- Fechas como `DateKey` (`YYYY-MM-DD`) con helpers en `shared-kernel/calendarDate` (`toDateKey` en hora de Perú, `addDays`, `daysBetween`, `dayOfWeek`).
- "Hoy" se calcula en el servidor (`readRequestTime` en `apps/erp/src/shared/server`: `connection()` + `toDateKey(new Date())`) dentro del `<Suspense>` de cada View, como exige Cache Components, y se pasa a los componentes cliente. Así no hay desajustes de hidratación.
- `ImageDropzone` de `@mitay/ui` admite `aspect="banner"` (3:1).
- `FilterChip` sube a `apps/erp/src/shared/components` (lo usan `catalog` y `campaigns`).
- Los datos de ejemplo se generan relativos a hoy (`buildCampaignsFixture`) para que siempre haya campañas activas, programadas y vencidas; no tienen imagen (se muestra un marcador).

## Contrato API (propuesto, acordar con backend)

| Método | Ruta | Uso |
|---|---|---|
| GET/POST/PUT/DELETE | `/campaigns[/:id]` | CRUD de campañas: `title`, `description`, `bannerUrl`, `squareImageUrl`, `startsOn`/`endsOn` (`YYYY-MM-DD`, hora de Perú) |
| POST | `/campaigns/:id/end` | Finalizar ahora (o `PUT` con `endsOn` = ayer) |
| GET | `/public/restaurants/:slug/campaigns` | Solo activas, para la carta pública y la app (el backend filtra por fecha) |

## Planes

En el plan Free la cantidad de eventos será limitada y en Plus no tendrá límite ([ADM-03](../ADM-03-plans-banners/spec.md)). El límite exacto está por definir; cuando exista, se valida en el dominio (`canCreateCampaign(plan, campaigns, today)`) y la UI muestra cuántos quedan.

## Fuera de alcance

- Vincular la campaña a platos específicos de la carta.
- Horarios dentro del día (por ejemplo, solo de 6 a 10 p. m.).
