# NOT-01 · Alertas de pedido en tiempo real

| Estado | Apps | Módulo | Fase | Depende de |
|---|---|---|---|---|
| ⛔ Fuera del MVP | erp | orders | — | — |

## Decisión (2026-11-30)

Se **retira del MVP** la pantalla `/orders` y el ítem "Pedidos" del menú del ERP. El MVP sirve para medir el impacto de MITAY, no para operar pedidos.

- **Sin alerta en vivo:** el pedido ya le llega al restaurante por WhatsApp; un segundo aviso (toast, sonido, WebSocket) es mucho trabajo para algo redundante. Se descarta el tiempo real ([ADR 0008](../README.md#decisiones-pendientes-con-backend) ya no es necesario).
- **Sin lista ni detalle de pedidos:** el restaurante atiende en WhatsApp, donde el cliente ya le compartió su nombre, número y ubicación. Repetir esos datos en el ERP no le aporta y expone datos personales sin necesidad (principio de proporcionalidad de la Ley 29733).
- **Sin estados ni marca "se concretó / no llegó":** pedirle trabajo extra al restaurante en el MVP genera datos a medias.
- Lo que sí queda: las intenciones de pedido se registran en el backend (ORD-04) y se ven **solo como métricas agregadas** en Inicio ([REST-05](../REST-05-metrics/spec.md)) y en el admin ([ADM-04](../ADM-04-conversions/spec.md)).

## Si se retoma después del MVP

Revisar con datos de uso si el restaurante deja el ERP abierto durante el servicio. Solo entonces evaluar: bandeja de intenciones sin datos personales, marca opcional de resultado y avisos en vivo.
