# ADM-01 · Restaurantes y clientes

| Estado | Apps | Módulo | Fase | Depende de |
|---|---|---|---|---|
| 🔵 UI lista | admin | administration | 3 · Operación en vivo, administración y directorio | FND-04, AUTH-03 |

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

### Clientes (`/customers`, `/customers/[id]`) · 🔵 UI lista

Alcance MVP: **solo lectura** de los clientes de la app y **suspender** una cuenta por infracción (spam, pedidos falsos, acoso a restaurantes). El admin no edita ni elimina clientes; el cliente edita sus datos desde la app. La app es solo **Android**: se ingresa con Google o con correo y contraseña (sin Apple).

`/customers` muestra solo el título y la lista. Las estadísticas van en **Inicio** (`/`), donde se concentra el análisis:

- [x] Inicio · Resumen: total de clientes, nuevos y activos en los últimos 30 días (activo = usó la app), suspendidos
- [x] Inicio · "Cómo ingresan": clientes por método (Google, correo y contraseña) con cantidad y porcentaje
- [x] Inicio · "De dónde son": top 5 distritos con cantidad y porcentaje; el resto en "Otros distritos" (si sobra uno solo se muestra por nombre) y "Sin distrito" al final
- [x] Inicio · Enlace "Ver clientes" y vacío "Aún no hay clientes"
- [x] Lista con búsqueda por nombre o correo (sin tildes ni mayúsculas) y filtro por estado con conteos; más recientes primero; tabla en escritorio y tarjetas en móvil
- [x] Detalle: correo, método de ingreso, distrito, registro, última actividad y pedidos iniciados
- [x] Suspender con motivo obligatorio (10 a 300 caracteres, interno de Sysari): no puede ingresar ni iniciar pedidos y al intentarlo ve que su cuenta está suspendida; reactivar con confirmación
- [x] Estados de carga, vacío, error y no encontrado (`?state=loading|empty|error`, solo desarrollo)
- [x] Reglas en `@mitay/core/administration`: `searchCustomers`, `summarizeCustomers` (con tests). La suspensión es común a restaurantes y clientes: `accountSuspension` (`getAccountStatus`, `countAccountsByStatus`, `suspendAccount`, `reactivateAccount`, `suspensionReasonSchema`)
- [x] Piezas compartidas en `presentation/shared`: `AccountStatusBadge`, `AccountFilters`, `AccountStatusCard`, `SuspendAccountDialog`, `DetailRows`, `useAccountModeration`
- Fuera del MVP: exportar, gráficos por fecha, filtros por distrito o método, historial de pedidos del cliente

## Contrato API (propuesto, acordar con backend)

| Método | Ruta | Uso |
|---|---|---|
| GET | `/admin/restaurants` | Listado con propietario y suspensión |
| GET | `/admin/restaurants/:id` | Detalle con propietario |
| PATCH | `/admin/restaurants/:id/status` | `{ status: 'active' \| 'suspended', reason? }`; `reason` obligatorio al suspender |
| GET | `/admin/customers` | Clientes de la app: `id`, `fullName`, `email`, `signInMethod` (`google` \| `email`), `districtName` (o `null`), `registeredOn`, `lastActiveOn`, `orderIntentCount`, `suspension` |
| GET | `/admin/customers/:id` | Detalle con los mismos campos |
| PATCH | `/admin/customers/:id/status` | `{ status: 'active' \| 'suspended', reason? }`; al suspender, el backend corta sus sesiones |

Con muchos clientes, el resumen debería venir calculado del backend (`GET /admin/customers/stats`) con la misma forma que `CustomerStats`.
