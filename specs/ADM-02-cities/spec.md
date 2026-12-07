# ADM-02 · Gestión de ciudades operativas

| Estado | Apps | Módulo | Fase | Depende de |
|---|---|---|---|---|
| 🔵 UI lista | admin | administration | 2 · Restaurante operativo | FND-04, AUTH-03 |

## Objetivo

Habilitar ciudades (Abancay, luego Cusco…) con su centro geográfico. Va antes que REST-04 y WEB-03, que dependen de ellas.

## Rutas y pantallas

- `/cities` → `CitiesView`
- `/cities/new` → `CityFormView` (crear)
- `/cities/[id]` → `CityFormView` (editar)

## Criterios de aceptación

Alcance MVP: listar, crear, editar y activar/desactivar. No se eliminan ciudades (tienen restaurantes y URLs públicas); se desactivan.

- [x] Lista: nombre, dirección web, cantidad de restaurantes y estado (Activa/Inactiva); activas primero. Vacío con "Agregar ciudad"
- [x] Crear/editar: nombre, dirección web (slug generado desde el nombre mientras no se edite a mano; editable) y centro en el mapa con latitud/longitud
- [x] El slug valida formato URL (minúsculas sin tildes, números y guiones) y que no lo use otra ciudad
- [x] Al editar una ciudad activa se avisa que cambiar el slug rompe enlaces y SEO
- [x] Activar/desactivar con interruptor; desactivar una ciudad con restaurantes pide confirmación
- [x] Una ciudad nueva se crea inactiva para prepararla antes de publicarla
- [x] Estados de carga, error, vacío y no encontrado (`?state=`)

## Cómo

- `core/shared-kernel`: `toCitySlug(name)`, `citySlugSchema`, `latitudeSchema` y `longitudeSchema` (estos dos los reutiliza REST-04).
- `core/administration`: `createCityFormSchema(takenSlugs)`, `getTakenCitySlugs`, `sortCities`, `countCitiesByStatus`, `needsDeactivationConfirmation`, `toCityFormValues`, `applyCityForm`.
- Mapa con `map-picker` de `@mitay/ui` (el mismo de REST-04).

## Contrato API (propuesto, acordar con backend)

| Método | Ruta | Uso |
|---|---|---|
| GET | `/admin/cities` | Lista con `restaurantCount` e `isActive` |
| POST | `/admin/cities` | Crear `{ name, slug, center, isActive }`; 409 si el slug existe |
| PUT | `/admin/cities/:id` | Editar los mismos campos |
