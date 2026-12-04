# ADM-01 · Restaurantes y clientes

| Estado | Apps | Módulo | Fase | Depende de |
|---|---|---|---|---|
| ⬜ Pendiente | admin | administration | 3 · Operación en vivo, administración y directorio | FND-04, AUTH-03 |

## Objetivo

Ver y moderar todos los restaurantes y los clientes de la app, con bloqueo preventivo. "Clientes" son solo los usuarios de la app mobile; las cuentas de los restaurantes (OWNER) se ven dentro del detalle de cada restaurante.

## Rutas y pantallas

- `/restaurants` → `RestaurantsView`, `/restaurants/[id]` → `RestaurantDetailView`
- `/customers` → `CustomersView` (clientes de la app)

## Criterios de aceptación

- [ ] Tabla con búsqueda y filtros (ciudad, estado, plan)
- [ ] Detalle del restaurante: perfil, plan, métricas básicas, historial
- [ ] Bloquear/desbloquear con motivo obligatorio y confirmación
- [ ] Lista de clientes finales con bloqueo

## Contrato API (propuesto, acordar con backend)

| Método | Ruta | Uso |
|---|---|---|
| GET | `/admin/restaurants` | Listado filtrable |
| PATCH | `/admin/restaurants/:id/status` | Bloqueo |
| GET | `/admin/users` | Clientes |
| PATCH | `/admin/users/:id/status` | Bloqueo |
