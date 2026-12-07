# NOT-02 · Avisos administrativos

| Estado | Apps | Módulo | Fase | Depende de |
|---|---|---|---|---|
| 🔵 UI lista (admin y campana del ERP) | admin, erp | notifications | 3 · Operación en vivo, administración y directorio | FND-04, AUTH-03 |

## Objetivo

Que Sysari envíe avisos a los restaurantes y que estos los lean en la campana de su panel: masivos (app publicada, nuevo plan, pago por evento) o a un restaurante (consejos, advertencias, temas de su cuenta).

## Rutas y pantallas

- admin: `/announcements` → `AnnouncementsView` (historial) y `/announcements/new` → `NewAnnouncementView` (redactar y enviar)
- erp: campana en la topbar (`NoticesMenu`)

## Criterios de aceptación

### Admin · historial (`/announcements`)

- [x] Lista de avisos enviados, más recientes primero: título, mensaje, para quién (todos o el restaurante), lectura ("6 de 7 · 86 %", o "Leído"/"Sin leer" si es uno) y fecha de envío
- [x] Marcas "Importante" y "Automático" (avisos que envía el sistema, como la suspensión)
- [x] Búsqueda por título, mensaje o restaurante y filtro Todos · Masivos · A un restaurante con conteos
- [x] Botón "Nuevo aviso"; mensaje de éxito al volver de enviar
- [x] Estados de carga, vacío (con "Escribir el primer aviso"), sin resultados y error (`?state=`)

### Admin · nuevo aviso (`/announcements/new`)

- [x] Destinatarios: todos los restaurantes o uno (selector con los suspendidos marcados)
- [x] Tipo: Información o Importante; título (5–80), mensaje (10–500) con contador y enlace opcional `https://`
- [x] Plantillas: App publicada, Nuevo plan, Pago por evento, Consejo: fotos, Advertencia de cuenta
- [x] Vista previa en vivo tal como se ve en la campana del ERP
- [x] Confirmación antes de enviar ("¿Enviar a los 7 restaurantes?"); un aviso enviado no se edita ni se borra
- [x] Reglas en `@mitay/core/notifications`: `announcementFormSchema`, `toAnnouncementRequest`, `searchAnnouncements`, `countAnnouncementsByAudience`, `getReadShare` (con tests)

### ERP · campana

- [x] Contador de no leídos, filtros y marcar como leído
- [x] "Abrir enlace" cuando el aviso trae enlace (marca el aviso como leído)
- [ ] Página `/notifications` con el historial completo

### Automáticos

- Suspender o reactivar un restaurante (ADM-01) genera un aviso `origin: 'system'` con el motivo; lo envía el backend, no se redacta aquí.
- Fuera del MVP: destinatarios por zona o plan, programar envío, editar o retirar un aviso enviado, avisos a clientes de la app.

## Cómo

- Tipos compartidos en `core/notifications/domain` (`notice.ts` para el ERP, `announcement.ts` para el admin).
- `FormActionsBar` de `@mitay/ui` suma `submittingLabel` y `dirtyMessage` opcionales para formularios que envían en vez de guardar.

## Contrato API (propuesto, acordar con backend)

| Método | Ruta | Uso |
|---|---|---|
| GET | `/admin/announcements` | Historial: `Announcement` con `audience`, `origin`, `recipientCount`, `readCount` |
| POST | `/admin/announcements` | `AnnouncementRequest`: `{ audience: { kind: 'all' } \| { kind: 'restaurant', restaurantId }, level, title, message, linkUrl \| null }` |
| GET | `/notifications` | Avisos del restaurante (`Notice` con `linkUrl` opcional) |
| PATCH | `/notifications/:id/read` | Marca como leído |
