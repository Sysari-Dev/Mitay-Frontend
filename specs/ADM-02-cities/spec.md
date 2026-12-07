# ADM-02 · Zonas de servicio (región, provincia, distrito)

| Estado | Apps | Módulo | Fase | Depende de |
|---|---|---|---|---|
| 🔵 UI lista | admin | administration | 2 · Restaurante operativo | FND-04, AUTH-03 |

## Objetivo

Habilitar de a pocos dónde funciona MITAY usando el árbol UBIGEO del INEI (región → provincia → distrito), que ya existe en el esquema `geo` del backend. El distrito es la unidad que usan la app y el registro de restaurantes. Va antes que REST-04, que depende de ellas.

## Rutas y pantallas

- `/zones` → `ZonesView` (menú "Zonas")

## Decisiones (2026-12-07)

- Los datos vienen **precargados** del INEI (desactivados) y el admin además puede **agregar** lo que falte.
- Sobre un distrito el admin puede **activarlo/desactivarlo** y **ajustar su centro** en el mapa. Nombre y código UBIGEO no se editan.
- Un distrito está **disponible** solo si él, su provincia y su región están activos. Desactivar una región o provincia **no cambia** el estado de sus hijos: al reactivarla vuelven los que estaban activos.
- No se elimina nada (las zonas tienen restaurantes); se desactiva.
- Sin slug ni URL pública: la web del MVP es solo landing ([WEB-03](../WEB-03-city-directory/spec.md) fuera del MVP).

## Criterios de aceptación

- [x] Árbol desplegable región → provincia → distrito, ordenado por nombre, con código UBIGEO, cantidad de hijos activos y de restaurantes
- [x] Resumen: distritos disponibles en la app
- [x] Búsqueda por nombre (sin tildes) o prefijo UBIGEO; al buscar se despliegan los resultados y se mantienen sus padres. Filtro Todas / Activas
- [x] Interruptor por nivel; desactivar una zona con restaurantes pide confirmación
- [x] Hijos activos bajo un padre inactivo muestran "Oculto: la provincia/región está inactiva"
- [x] Agregar región (código de 2 dígitos), provincia (4, empieza con el de su región) o distrito (6, empieza con el de su provincia, con centro en el mapa). Código único; se agrega inactiva
- [x] Ajustar el centro de un distrito con mapa o latitud/longitud
- [x] Estados de carga, error, vacío y sin resultados (`?state=`)

## Cómo

- `core/administration` (`geoZones.ts`): `buildZoneTree`, `filterZoneTree`, `isDistrictAvailable`, `countAvailableDistricts`, `needsZoneDeactivationConfirmation`, `createZoneFormSchema`, `createDistrictFormSchema`, `districtCenterSchema`, `getTakenUbigeoCodes`, `setZoneActive`, `addRegion`, `addProvince`, `addDistrict`, `moveDistrictCenter`.
- `core/shared-kernel`: `latitudeSchema` y `longitudeSchema` (también los usa REST-04).
- `@mitay/ui/organisms/location-field`: mapa + latitud/longitud, compartido con REST-04.

## Contrato API (propuesto, acordar con backend)

Tablas `geo.REGION`, `geo.PROVINCE`, `geo.DISTRICT`. Falta que el backend devuelva `restaurantCount` por distrito.

| Método | Ruta | Uso |
|---|---|---|
| GET | `/admin/geo/tree` | Regiones, provincias y distritos con `isActive` y `restaurantCount` |
| PATCH | `/admin/geo/{regions\|provinces\|districts}/:id` | `{ isActive }`; en distritos también `{ centerLat, centerLng }` |
| POST | `/admin/geo/regions` | `{ ubigeoCode, name }`; 409 si el código existe |
| POST | `/admin/geo/provinces` | `{ regionId, ubigeoCode, name }` |
| POST | `/admin/geo/districts` | `{ provinceId, ubigeoCode, name, centerLat, centerLng }` |
| GET | `/public/geo/service-area` | Para la app, el registro y Editar perfil: `{ regions, provinces, districts }` solo con distritos disponibles y sus padres (forma `ServiceArea`, ver `toServiceArea`) |
