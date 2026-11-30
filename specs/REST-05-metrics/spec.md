# REST-05 · Resumen de métricas básicas

| Estado | Apps | Módulo | Fase | Depende de |
|---|---|---|---|---|
| ⬜ Pendiente | erp | analytics | 4 · Crecimiento y analítica | FND-04 |

## Objetivo

Que el restaurante vea en **Inicio** cuántos pedidos le genera MITAY: es la prueba de valor que lo hace quedarse y, más adelante, pasarse al plan Plus. Reemplaza a la antigua pantalla "Pedidos" ([NOT-01](../NOT-01-live-orders/spec.md), fuera del MVP).

## Rutas y pantallas

- `/` → `DashboardView` (reemplaza la vista de baja fidelidad)

## Criterios de aceptación (MVP · plan Free)

- [ ] Gráfico de **pedidos iniciados por día de los últimos 30 días** (días sin pedidos se muestran en 0), con tokens `chart-*`
- [ ] Total de los 30 días junto al gráfico
- [ ] Nombre honesto: "**Pedidos iniciados**" (el cliente armó su pedido y abrió WhatsApp; no sabemos si lo envió). Nunca "ventas"
- [ ] Sin datos personales del cliente: solo conteos por día
- [ ] Estados: carga (skeleton con la forma del gráfico), vacío amable para restaurantes nuevos ("Cuando tus clientes pidan desde MITAY, los verás aquí") y error
- [ ] Mobile-first: legible a 360 px; cada barra con su valor accesible (tooltip y texto para lectores de pantalla)

## Planes

| | Free (MVP) | Plus (después del MVP) |
|---|---|---|
| Rango del gráfico | Últimos 30 días, fijo | Sin límite y rango a elección |
| Analítica | Solo pedidos iniciados por día | Paneles y analítica sin límite (platos más pedidos, horas y días pico, comparativos) |

El detalle de planes vive en [ADM-03](../ADM-03-plans-banners/spec.md). En el MVP no se muestra ningún bloque bloqueado ni CTA de Plus.

## Cómo

- Módulo `analytics`. Dominio en `core/analytics/domain`: `fillMissingDays(points, today, days)` para completar con 0 los días sin pedidos y `sumIntents(points)`; usar `shared-kernel/calendarDate` (`toDateKey` en hora de Perú, `addDays`).
- "Hoy" se calcula en el servidor con `connection()` dentro del `<Suspense>` de la View (mismo patrón que CAT-05).
- Librería de gráficos: definir en el plan (recomendado: Recharts) y anotarla en el catalog. Alternativa sin dependencia: barras con CSS, suficientes para 30 puntos.

## Contrato API (propuesto, acordar con backend)

| Método | Ruta | Uso |
|---|---|---|
| GET | `/restaurants/me/metrics/order-intents?days=30` | `[{ date: 'YYYY-MM-DD', count }]` en hora de Perú. En Free el backend limita `days` a 30 |

## Fuera de alcance

- Todo lo marcado como Plus en la tabla de planes.
- Lista o detalle de pedidos individuales.
