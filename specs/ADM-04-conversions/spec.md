# ADM-04 · Métricas de pedidos

| Estado | Apps | Módulo | Fase | Depende de |
|---|---|---|---|---|
| ⬜ Pendiente | admin | administration | 4 · Crecimiento y analítica | ADM-01 |

## Objetivo

Medir cuántas intenciones de pedido genera MITAY para cada negocio, y qué días y horas concentran más pedidos. Es la prueba de valor para vender planes y para evaluar el MVP.

## Rutas y pantallas

- `/metrics` → `MetricsView` (menú: "Métricas")

## Criterios de aceptación

- [ ] Filtros por fechas, ciudad y restaurante
- [ ] Totales y gráfico por día; días de la semana y horas con más pedidos
- [ ] Exportar CSV
- [ ] Sin datos personales del cliente (ver Privacidad)

## Privacidad (decisión 2026-11-30)

Las métricas no necesitan identificar a nadie. El admin trabaja solo con:

- Identificador **anónimo** del usuario (para contar clientes únicos o recurrentes), nunca nombre ni teléfono.
- **Distrito** o zona aproximada, nunca la ubicación exacta.
- Fecha y hora, restaurante, platos, total y método de pago.

El nombre, el número y la ubicación exacta solo viajan en el mensaje de WhatsApp que el propio cliente decide enviar. La app debe pedir consentimiento y mostrar la política de privacidad (WEB-06) indicando que los datos se usan para métricas. Antes del lanzamiento, validar con un abogado las obligaciones de la Ley 29733 (incluida la inscripción de bancos de datos personales).

## Contrato API (propuesto, acordar con backend)

| Método | Ruta | Uso |
|---|---|---|
| GET | `/admin/order-intents` | Intenciones de pedido filtradas, ya anonimizadas |
| GET | `/admin/order-intents/summary` | Totales por día, día de la semana y hora |
