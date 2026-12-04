# FND-04 · Shell del ERP y del Admin

| Estado | Apps | Módulo | Fase | Depende de |
|---|---|---|---|---|
| 🟡 Shell del ERP y del admin maquetados (UI); falta proteger rutas (AUTH-03) | erp, admin | — | 0 · Fundaciones | FND-03 |

## Objetivo

Estructura de navegación de los paneles: barra lateral, barra superior y contenedor de páginas, usable desde el celular (los dueños de restaurantes trabajan desde el teléfono).

## Rutas y pantallas

- erp: grupo `app/(dashboard)/` con `layout.tsx`
- admin: grupo `app/(dashboard)/` con `layout.tsx`

## Criterios de aceptación

- [ ] `DashboardTemplate` en `@mitay/ui/templates` (sidebar colapsable, topbar, área de contenido)
- [ ] En móvil la navegación se abre como `sheet`; en escritorio sidebar fija
- [ ] Topbar con: campana (NOT-02), ThemeToggle y menú de usuario. El interruptor abierto/cerrado (REST-03) ya no va aquí.
- [ ] Navegación del ERP: Inicio · Mi negocio (Mi restaurante, Mi carta, Campañas) · Cuenta (Mi cuenta). Sin "Pedidos": NOT-01 quedó fuera del MVP
- [ ] Navegación del Admin: Inicio, Restaurantes, Usuarios, Ciudades, Planes y banners, Conversiones, Auditoría, Avisos
- [ ] Estado activo de la ruta actual y títulos por página

## Cómo

- Template genérico en `packages/ui/src/templates/dashboard-template.tsx` recibe los items de navegación por props.
- Los items concretos viven en `apps/<app>/src/shared/components/` (son de una sola app).

## Avance

- [x] Admin: grupo `app/(dashboard)/` con `AdminLayout` (`apps/admin/src/shared/components`) sobre `DashboardTemplate` de `@mitay/ui`, igual que el ERP. Barra lateral del MVP: Inicio · Operación (Restaurantes `/restaurants`, Clientes `/customers`, Ciudades `/cities`) · Comunicación (Avisos `/announcements`) · Seguimiento (Métricas `/metrics`) · Cuenta (Mi cuenta `/account`). Barra superior: interruptor de tema y menú de usuario (Mi cuenta, Cerrar sesión con confirmación → login del admin). Cada pantalla es una View que solo muestra su título (`PageTitle`), lista para maquetar. Acento índigo de Sysari (ver guía de UI). Planes, Publicidad (ADM-03) y Registro de actividad (ADM-05) quedan fuera del MVP.
- [ ] `/restaurants/[id]` (detalle de restaurante, ADM-01): se crea al maquetar la lista.
