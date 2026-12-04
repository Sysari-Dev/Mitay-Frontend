# REST-03 · Disponibilidad operativa

| Estado | Apps | Módulo | Fase | Depende de |
|---|---|---|---|---|
| ⬜ Pendiente | erp | restaurant | 2 · Restaurante operativo | REST-01, FND-04 |

## Objetivo

Interruptor manual para cerrar temporalmente el restaurante ante imprevistos, sin tocar el horario.

## Rutas y pantallas

- Interruptor abierto/cerrado: ya no va en la topbar del ERP (decisión del 2026-12-04, la topbar queda con avisos, tema y usuario). Definir su ubicación, por ejemplo en Inicio o en Mi restaurante. El estado calculado ya se muestra en la tarjeta del pie del sidebar (`RestaurantStatusCard`), sin interruptor por decisión del 2026-12-04.

## Criterios de aceptación

- [ ] Estado calculado visible: "Abierto ahora", "Cerrado por horario" o "Cerrado manualmente"
- [ ] Confirmación al cerrar manualmente, con motivo opcional
- [ ] Actualización optimista con reversión si el backend falla

## Cómo

- `core/restaurant/domain`: `getOperationalStatus(restaurant, now)` (combina interruptor + `isOpenNow`; lo reutiliza Expo).

## Contrato API (propuesto, acordar con backend)

| Método | Ruta | Uso |
|---|---|---|
| PATCH | `/restaurants/me/availability` | Abre o cierra manualmente |
