# ADM-05 · Registro de actividad del sistema

| Estado | Apps | Módulo | Fase | Depende de |
|---|---|---|---|---|
| ⛔ Fuera del MVP | admin | administration | 4 · Crecimiento y analítica | ADM-01 |

## Decisión (2026-12-04)

Se **retira del MVP**: el MVP debe ser funcional y operativo, sin módulos que no se usarán al lanzar. Se quitan su ruta y su ítem del menú del admin; esta spec se conserva para retomarla después.

## Objetivo

Consultar cambios críticos: precios, bajas de productos, cambios de RUC.

## Rutas y pantallas

- `/audit-log` → `AuditLogView`

## Criterios de aceptación

- [ ] Tabla: fecha, actor, acción, entidad y diferencia antes/después
- [ ] Filtros por tipo de acción, restaurante y fechas
- [ ] Solo lectura

## Contrato API (propuesto, acordar con backend)

| Método | Ruta | Uso |
|---|---|---|
| GET | `/admin/audit-log` | Eventos filtrados |
