# REST-05 · Resumen de métricas básicas

| Estado | Apps | Módulo | Fase | Depende de |
|---|---|---|---|---|
| 🔵 UI lista | erp | analytics | 4 · Crecimiento y analítica | FND-04 |

## Objetivo

Que el restaurante vea en **Inicio** cuántos pedidos le genera MITAY: es la prueba de valor que lo hace quedarse y, más adelante, pasarse al plan Plus. Reemplaza a la antigua pantalla "Pedidos" ([NOT-01](../NOT-01-live-orders/spec.md), fuera del MVP).

## Rutas y pantallas

- `/` → `DashboardView` (reemplaza la vista de baja fidelidad)

## Criterios de aceptación (MVP · plan Free)

- [x] Gráfico de **pedidos iniciados por día de los últimos 30 días** (días sin pedidos se muestran en 0), con tokens `chart-*`
- [x] Total de los 30 días junto al gráfico
- [x] Nombre honesto: "**Pedidos iniciados**" (el cliente armó su pedido y abrió WhatsApp; no sabemos si lo envió). Nunca "ventas"
- [x] Sin datos personales del cliente: solo conteos por día
- [x] Estados: carga (skeleton con la forma del gráfico), vacío amable para restaurantes nuevos ("Cuando tus clientes pidan desde MITAY, los verás aquí") y error
- [x] Mobile-first: legible a 360 px; cada barra es un botón con su valor accesible; al tocarla, pasar el cursor o enfocarla se ve "Vie, 20 nov. · 12 pedidos" (por defecto, hoy)
- [x] Información básica del negocio, sin estadísticas: saludo con el estado del local (abierto, cerrado o cerrado temporalmente) y accesos a Mi carta (platos y agotados) y Campañas (activas y programadas)

## Planes

| | Free (MVP) | Plus (después del MVP) |
|---|---|---|
| Rango del gráfico | Últimos 30 días, fijo | Sin límite y rango a elección |
| Analítica | Solo pedidos iniciados por día | Paneles y analítica sin límite (platos más pedidos, horas y días pico, comparativos) |

El detalle de planes vive en [ADM-03](../ADM-03-plans-banners/spec.md). En el MVP no se muestra ningún bloque bloqueado ni CTA de Plus.

## Cómo

- Módulo `analytics`. Dominio en `core/analytics/domain`: `fillMissingDays(points, today, days)` (completa con 0, suma días repetidos, ignora fuera de rango), `sumOrderIntents` y `getMaxOrderIntents`; constante `FREE_PLAN_METRICS_DAYS = 30`.
- Pantalla en `apps/erp/src/modules/analytics/presentation/dashboard/`: sections `DashboardHeaderSection`, `OrderIntentsSection`, `BusinessShortcutsSection`; component `OrderIntentsChart`. Datos de ejemplo relativos a hoy (`buildOrderIntentsFixture`); `?state=empty` muestra un restaurante sin pedidos.
- "Hoy" y la hora actual se calculan en el servidor con `readRequestTime` (`apps/erp/src/shared/server`: `connection()` + `toDateKey`) dentro del `<Suspense>` de la View; lo usan Inicio y Campañas.
- Gráfico con **barras CSS**, sin librería: suficientes para 30 puntos y livianas en celulares. Si Plus necesita gráficos complejos, se evalúa una librería entonces.

## Contrato API (propuesto, acordar con backend)

| Método | Ruta | Uso |
|---|---|---|
| GET | `/restaurants/me/metrics/order-intents?days=30` | `[{ date: 'YYYY-MM-DD', count }]` en hora de Perú. En Free el backend limita `days` a 30 |

## Fuera de alcance

- Todo lo marcado como Plus en la tabla de planes.
- Lista o detalle de pedidos individuales.
