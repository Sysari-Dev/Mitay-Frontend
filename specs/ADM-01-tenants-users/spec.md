# ADM-01 · Restaurantes y clientes

| Estado | Apps | Módulo | Fase | Depende de |
|---|---|---|---|---|
| 🟡 Restaurantes listos (UI); falta Clientes | admin | administration | 3 · Operación en vivo, administración y directorio | FND-04, AUTH-03 |

## Objetivo

Ver y moderar todos los restaurantes y los clientes de la app, con bloqueo preventivo. "Clientes" son solo los usuarios de la app mobile; las cuentas de los restaurantes (OWNER) se ven dentro del detalle de cada restaurante.

## Rutas y pantallas

- `/restaurants` → `RestaurantsView`, `/restaurants/[id]` → `RestaurantDetailView`
- `/customers` → `CustomersView` (clientes de la app)

## Criterios de aceptación

### Restaurantes (`/restaurants`, `/restaurants/[id]`) · 🔵 UI lista

Alcance MVP: listar, ver el detalle con el propietario y suspender o reactivar. El admin **no edita ni elimina** restaurantes: los datos los corrige el propietario desde el ERP y la eliminación la hace él desde Mi cuenta (AUTH-04).

- [x] Lista con búsqueda por restaurante, propietario o correo (sin tildes ni mayúsculas) y filtro por estado (Todos, Activos, Suspendidos) con conteos; más recientes primero
- [x] Tabla en escritorio y tarjetas en móvil; cada fila abre el detalle
- [x] Vacío ("Aún no hay restaurantes") y sin resultados (con "Limpiar filtros")
- [x] Detalle: dirección, WhatsApp de pedidos, página pública (oculta si está suspendido) y fecha de registro
- [x] Propietario: nombre, correo y celular
- [x] Suspender con motivo obligatorio (10 a 300 caracteres) y diálogo que explica las consecuencias; el restaurante deja de aparecer en la app y la web, el propietario conserva el panel y ve el motivo
- [x] Reactivar con confirmación; borra el motivo
- [x] Estados de carga, error y no encontrado (`?state=loading|error|empty`, solo desarrollo)
- [x] Reglas en `@mitay/core/administration`: `searchRestaurants`, `countRestaurantsByStatus`, `suspensionReasonSchema`, `suspendRestaurant`, `reactivateRestaurant` (con tests)
- Fuera del MVP: filtros por ciudad y plan (hoy solo hay Abancay y plan Free), métricas e historial en el detalle

### Clientes (`/customers`) · ⬜ Pendiente

- [ ] Lista de clientes finales con bloqueo

## Contrato API (propuesto, acordar con backend)

| Método | Ruta | Uso |
|---|---|---|
| GET | `/admin/restaurants` | Listado con propietario y suspensión |
| GET | `/admin/restaurants/:id` | Detalle con propietario |
| PATCH | `/admin/restaurants/:id/status` | `{ status: 'active' \| 'suspended', reason? }`; `reason` obligatorio al suspender |
| GET | `/admin/users` | Clientes |
| PATCH | `/admin/users/:id/status` | Bloqueo |
