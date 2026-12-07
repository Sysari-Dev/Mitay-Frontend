# Specs y hoja de ruta

Fuente única del **estado del proyecto**. Al iniciar una sesión, leer este archivo y luego solo el spec de la tarea a trabajar.

Progreso: **2 hechas**, **11 con UI lista**, **5 en esqueleto o en progreso**, **13 pendientes** y **4 fuera del MVP** de 35.

Leyenda: ✅ Hecho · 🔵 UI lista (maquetada con datos de ejemplo, falta conectar la API) · 🟡 Esqueleto / en progreso · ⬜ Pendiente · ⛔ Fuera del MVP (decisión registrada en su spec)

Una tarea pasa a 🔵 cuando su pantalla está maquetada en FND-08 y aprobada; pasa a ✅ solo cuando funciona con el backend real.

## Alcance

Este repo implementa la parte **web** del documento de requerimientos:

| Grupo | Qué cubre | App |
|---|---|---|
| FND | Fundaciones técnicas (no están en el documento original) | todas |
| AUTH | Acceso al ERP y al Admin | erp, admin |
| REST | Gestión del restaurante (B2B) | erp |
| CAT | Carta y campañas | erp |
| NOT | Alertas y avisos | erp, admin |
| ADM | Administración y auditoría de Sysari | admin |
| WEB | Landing, captación B2B, SEO e ingresos (no están en el documento original) | web |

**Fuera de este repo** (app mobile del cliente, React Native/Expo): ORD-01 perfil del consumidor, ORD-02 exploración, ORD-03 validación de horario y cobertura, ORD-04 registro de intención de pedido. Lo que se reutiliza aquí: las intenciones de ORD-04 se **leen solo como métricas agregadas** en REST-05 (Inicio del ERP) y ADM-04 (admin), sin datos personales del cliente; la regla de ORD-03 (`canPlaceOrder`) puede vivir en `@mitay/core` para que Expo la importe; los datos públicos de ORD-02 alimentan WEB-03.

## Fase 0 · Fundaciones

| Código | Tarea | Apps | Estado | Depende de |
|---|---|---|---|---|
| [FND-01](FND-01-monorepo/spec.md) | Monorepo y herramientas | todas | ✅ Hecho | — |
| [FND-02](FND-02-design-system/spec.md) | Sistema de diseño base | todas | ✅ Hecho | FND-01 |
| [FND-03](FND-03-ui-kit/spec.md) | Kit de componentes UI | todas | ⬜ Pendiente | FND-02 |
| [FND-04](FND-04-app-shell/spec.md) | Shell del ERP y del Admin | erp, admin | 🟡 Shells maquetados; falta proteger rutas | FND-03 |
| [FND-05](FND-05-data-layer/spec.md) | Capa de datos | erp, admin, web | ⬜ Pendiente | FND-01 |
| [FND-06](FND-06-lint-rules/spec.md) | Reglas de arquitectura automáticas | todas | ⬜ Pendiente | FND-01 |
| [FND-07](FND-07-ci-deploy/spec.md) | Git, CI y despliegue | todas | ⬜ Pendiente | FND-01 |
| [FND-08](FND-08-erp-mockups/spec.md) | Maquetado del ERP (solo UI, datos de ejemplo) | erp | 🟡 Esqueleto | FND-03, FND-04 |

## Fase 1 · Acceso y presencia pública

| Código | Tarea | Apps | Estado | Depende de |
|---|---|---|---|---|
| [AUTH-01](AUTH-01-login-register/spec.md) | Registro e inicio de sesión | erp, admin | 🟡 Login, registro y verificación del ERP y login del admin listos (UI) | FND-03, FND-05, AUTH-03 |
| [AUTH-02](AUTH-02-google-login/spec.md) | Autenticación con Google | erp | ⬜ Pendiente | AUTH-01 |
| [AUTH-03](AUTH-03-sessions/spec.md) | Gestión de sesiones y roles | erp, admin | ⬜ Pendiente | FND-05 |
| [AUTH-04](AUTH-04-password-management/spec.md) | Gestión de contraseñas y Mi cuenta | erp, admin | 🟡 Mi cuenta lista; falta recuperación | AUTH-01 |
| [WEB-01](WEB-01-landing/spec.md) | Landing principal | web | 🟡 Esqueleto | FND-03 |
| [WEB-02](WEB-02-for-restaurants/spec.md) | Página para restaurantes (captación B2B) | web | ⬜ Pendiente | FND-03 |
| [WEB-04](WEB-04-technical-seo/spec.md) | SEO técnico | web | ⬜ Pendiente | WEB-01 |
| [WEB-06](WEB-06-legal-pages/spec.md) | Páginas legales y contacto | web | ⬜ Pendiente | WEB-01 |

## Fase 2 · Restaurante operativo

| Código | Tarea | Apps | Estado | Depende de |
|---|---|---|---|---|
| [REST-01](REST-01-profile-schedule/spec.md) | Perfil corporativo y horarios | erp | ⬜ Pendiente | FND-04, AUTH-03 |
| [REST-02](REST-02-branding/spec.md) | Personalización de marca | erp | 🔵 UI lista | REST-01, FND-03 |
| [REST-03](REST-03-availability/spec.md) | Disponibilidad operativa | erp | ⬜ Pendiente | REST-01, FND-04 |
| [REST-04](REST-04-location-coverage/spec.md) | Ubicación y radio de reparto | erp | 🔵 UI lista | REST-01 |
| [CAT-01](CAT-01-categories-dishes/spec.md) | Gestión de categorías y platos | erp | 🔵 UI lista | FND-03, FND-04 |
| [CAT-02](CAT-02-dish-availability/spec.md) | Control de inventario rápido | erp | 🔵 UI lista | CAT-01 |
| [ADM-02](ADM-02-cities/spec.md) | Zonas de servicio (región, provincia, distrito) | admin | 🔵 UI lista | FND-04, AUTH-03 |

## Fase 3 · Operación en vivo, administración y directorio

| Código | Tarea | Apps | Estado | Depende de |
|---|---|---|---|---|
| [NOT-01](NOT-01-live-orders/spec.md) | Alertas de pedido en tiempo real | erp | ⛔ Fuera del MVP | — |
| [NOT-02](NOT-02-admin-notices/spec.md) | Avisos administrativos | admin, erp | 🔵 UI lista | FND-04, AUTH-03 |
| [ADM-01](ADM-01-tenants-users/spec.md) | Restaurantes y clientes | admin | 🔵 UI lista | FND-04, AUTH-03 |
| [ADM-03](ADM-03-plans-banners/spec.md) | Gestor de publicidad y planes | admin | ⛔ Fuera del MVP | ADM-01, ADM-02 |
| [WEB-03](WEB-03-city-directory/spec.md) | Directorio SEO por ciudad | web | ⛔ Fuera del MVP | WEB-04, ADM-02 |
| [WEB-05](WEB-05-analytics/spec.md) | Medición y conversión | web, erp | ⬜ Pendiente | WEB-01, WEB-06 |

## Fase 4 · Crecimiento y analítica

| Código | Tarea | Apps | Estado | Depende de |
|---|---|---|---|---|
| [REST-05](REST-05-metrics/spec.md) | Inicio: pedidos iniciados por día (30 días) | erp | 🔵 UI lista | FND-04 |
| [CAT-03](CAT-03-pdf-extractor/spec.md) | Extractor de cartas en PDF | erp | 🔵 UI lista | CAT-01 |
| [CAT-04](CAT-04-bulk-confirm/spec.md) | Confirmación masiva de carta | erp | 🔵 UI lista | CAT-03 |
| [CAT-05](CAT-05-campaigns/spec.md) | Publicación de eventos y campañas | erp | 🔵 UI lista | CAT-01, REST-02 |
| [ADM-04](ADM-04-conversions/spec.md) | Métricas de pedidos | admin | ⬜ Pendiente | ADM-01 |
| [ADM-05](ADM-05-audit-log/spec.md) | Registro de actividad del sistema | admin | ⛔ Fuera del MVP | ADM-01 |

## Decisiones de producto

| Fecha | Decisión | Detalle |
|---|---|---|
| 2026-11-30 | Sin pantalla "Pedidos" en el ERP | El MVP mide impacto; el pedido se atiende en WhatsApp. Ver [NOT-01](NOT-01-live-orders/spec.md) |
| 2026-11-30 | Inicio muestra "pedidos iniciados" por día, últimos 30 días | Nunca "ventas": no sabemos si el cliente envió el WhatsApp. Ver [REST-05](REST-05-metrics/spec.md) |
| 2026-11-30 | Planes Free y Plus | Free: eventos limitados y 30 días de métricas. Plus: sin límites en eventos, paneles y analítica. Ver [ADM-03](ADM-03-plans-banners/spec.md) |
| 2026-12-04 | Topbar del ERP solo con avisos, tema y usuario | El interruptor abierto/cerrado sale de la topbar; Cerrar sesión lleva a la web. Ver [REST-03](REST-03-availability/spec.md) |
| 2026-12-04 | Admin del MVP: Restaurantes, Clientes, Zonas (antes Ciudades), Avisos, Métricas y Mi cuenta | Planes y Publicidad (ADM-03) y Registro de actividad (ADM-05) salen del MVP; "Clientes" son solo los de la app. Ver [FND-04](FND-04-app-shell/spec.md) |
| 2026-12-07 | Web del MVP = solo landing | Invita a descargar la app; sin directorio ni pedidos desde la web. WEB-03 sale del MVP. Ver [WEB-03](WEB-03-city-directory/spec.md) |
| 2026-12-07 | "Ciudades" pasa a "Zonas" con el árbol UBIGEO (región → provincia → distrito) | Precargado del INEI y se puede agregar; el admin activa y ajusta el centro del distrito; desactivar un padre oculta a los hijos sin cambiar su estado; nada se elimina. Ver [ADM-02](ADM-02-cities/spec.md) |
| 2026-12-07 | El restaurante elige su ubicación en cascada región → provincia → distrito | Registro y Editar perfil; solo zonas disponibles de ADM-02; al backend va solo `districtId`. Ver [AUTH-01](AUTH-01-login-register/spec.md) |
| 2026-12-07 | Piezas de listas en `@mitay/ui` | `StatusBadge`, `FilterChipGroup`, `SearchInput`, `DataList`, `ErrorState`, `FormActionsBar` y `usePreviewState` se comparten entre erp y admin. `@mitay/ui` suma `@types/node` (dev) por `process.env`. Ver [guía de UI](../docs/guides/ui.md) |
| 2026-12-07 | Clientes del admin: solo lectura, con suspensión por infracción | `/customers` es solo la lista; las estadísticas (cuántos son, cómo ingresan, de dónde son) van en Inicio, donde se concentra el análisis. Suspender por spam o acoso a restaurantes con motivo interno. Ver [ADM-01](ADM-01-tenants-users/spec.md) |
| 2026-12-07 | Avisos del admin: masivos o a un restaurante; se retiran, no se editan ni se borran | Plantillas, vista previa como en la campana del ERP y enlace opcional. Retirar saca el aviso de las campanas y lo deja en el historial como "Retirado"; la suspensión genera un aviso automático que no se retira a mano. Ver [NOT-02](NOT-02-admin-notices/spec.md) |
| 2026-12-07 | App del cliente solo Android | Se ingresa con Google o con correo y contraseña; sin Apple. Ver [ADM-01](ADM-01-tenants-users/spec.md) |
| 2026-12-07 | El admin suspende restaurantes, no los edita ni elimina | Suspender exige motivo y oculta el local de la app y la web; el propietario conserva el panel. Ver [ADM-01](ADM-01-tenants-users/spec.md) |
| 2026-11-30 | Sin datos personales del cliente fuera de WhatsApp | El ERP no muestra nombre, teléfono ni ubicación; el admin usa ID anónimo y distrito. Ver [ADM-04](ADM-04-conversions/spec.md) |

**Siguiente tarea sugerida:** maquetar Métricas del admin (ADM-04), la última pantalla del admin que falta. La recuperación de contraseña espera el flujo del backend. El contrato del registro con backend ya está en AUTH-01.

## Decisiones pendientes con backend

| ADR | Tema | Bloquea |
|---|---|---|
| 0005-auth | Refresh token: cookie httpOnly y variante para Expo | AUTH-03 |
| 0006-uploads | Subida de imágenes: URL firmada vs vía backend | REST-02, CAT-01, CAT-05 |
| 0008-realtime | Tiempo real: WebSocket vs SSE | Nada: no se necesita en el MVP (NOT-01 fuera) |
| 0009-analytics | Herramienta de analítica web | WEB-05 |

## Flujo de trabajo (SDD)

1. Elegir la siguiente tarea ⬜ cuyas dependencias estén ✅.
2. Leer **solo** su `spec.md`. Si falta algo o cambia el alcance, actualizar el spec antes de programar.
3. Si la tarea es grande, agregar en la misma carpeta un `plan.md` (archivos, componentes, decisiones) y acordarlo.
4. Implementar marcando los criterios `- [x]` a medida que se cumplen.
5. Al terminar: `pnpm check` en verde, cambiar el estado en el spec **y** en este índice, y actualizar el contador de progreso.
6. PR con el código en el título: `feat(catalog): CAT-01 gestión de categorías y platos`.
7. Una tarea nueva se crea copiando [`_template/spec.md`](_template/spec.md) con un código del grupo correspondiente y slug en inglés.
