# FND-08 · Maquetado del ERP

| Estado | Apps | Módulo | Fase | Depende de |
|---|---|---|---|---|
| 🟡 Esqueleto | erp | identity, restaurant, catalog, campaigns, notifications, analytics | 0 · Fundaciones | FND-03, FND-04 |

## Objetivo

Maquetar **solo la interfaz** de todas las pantallas del ERP con datos de ejemplo fijos, para validar diseño, flujos y experiencia móvil del dueño del restaurante antes de conectar backend. Cada spec funcional (AUTH, REST, CAT, NOT) reutiliza después estas vistas y solo reemplaza los datos de ejemplo por datos reales.

## Rutas y pantallas

Navegación (sin "Configuración": el MVP solo muestra lo que funciona):

| Grupo | Items |
|---|---|
| — | Inicio |
| Mi negocio | Mi restaurante (perfil, horario, marca, cobertura), Mi carta, Campañas |
| Cuenta | Mi cuenta (correo y contraseña) |


| Ruta | View | Módulo | Spec funcional que la conectará |
|---|---|---|---|
| `/login` | `LoginView` | identity | AUTH-01, AUTH-02 |
| `/register` | `RegisterView` | identity | AUTH-01, AUTH-02 |
| `/forgot-password` | `ForgotPasswordView` | identity | AUTH-04 |
| `/reset-password` | `ResetPasswordView` | identity | AUTH-04 |
| `/onboarding` | `OnboardingView` | restaurant | REST-01 |
| `/` | `DashboardView` (pedidos iniciados por día, últimos 30 días) | analytics | REST-05 |
| `/catalog` | `CatalogView` | catalog | CAT-01, CAT-02 |
| `/catalog/dishes/new`, `/catalog/dishes/[id]` | `DishFormView` | catalog | CAT-01 |
| `/catalog/import` | `CatalogImportView` (paso subir + paso revisar) | catalog | CAT-03, CAT-04 |
| `/campaigns` | `CampaignsView` | campaigns | CAT-05 |
| `/campaigns/new`, `/campaigns/[id]` | `CampaignFormView` | campaigns | CAT-05 |
| `/notifications` | `NotificationsView` | notifications | NOT-02 |
| `/restaurant` | `RestaurantProfileView` (pestaña Perfil) | restaurant | REST-01 |
| `/restaurant/schedule` | `RestaurantScheduleView` (pestaña Horario) | restaurant | REST-01 |
| `/restaurant/branding` | `RestaurantBrandingView` (pestaña Marca) | restaurant | REST-02 |
| `/restaurant/delivery` | `RestaurantDeliveryView` (pestaña Cobertura) | restaurant | REST-04 |
| `/account` | `AccountView` (Mi cuenta) | identity | AUTH-04 |

Elementos globales en la topbar del shell (FND-04), en este orden: campana de avisos (NOT-02), interruptor de tema y menú de usuario. El interruptor abierto/cerrado (REST-03) salió de la topbar el 2026-12-04; su lugar se define en REST-03. Sin "Pedidos" ni aviso de pedido en vivo: NOT-01 quedó fuera del MVP.

## Criterios de aceptación

- [ ] Todas las rutas de la tabla existen y renderizan su View; `/login`, `/register`, `/forgot-password` y `/reset-password` fuera del grupo `(dashboard)`, el resto dentro.
- [ ] Datos de ejemplo realistas de Abancay (platos, precios en céntimos mostrados con `formatPEN`, horarios, pedidos iniciados por día) en `apps/erp/src/modules/<module>/presentation/shared/fixtures/`.
- [ ] Cada vista con datos muestra sus estados de carga (skeleton), vacío, error y éxito; se pueden previsualizar con el parámetro `?state=loading|empty|error` solo en desarrollo.
- [ ] Formularios con validación visual (errores por campo, botón con estado "Guardando…") sin envío real.
- [ ] Interacciones locales simuladas: interruptor abierto/cerrado, marcar plato agotado, pasos del importador y del onboarding.
- [ ] Mobile-first: correcto a 360 px, 768 px y 1280 px, sin scroll horizontal; acción principal al alcance del pulgar en móvil.
- [ ] Solo tokens de color; revisado en tema claro y oscuro; navegable con teclado y con contraste AA.
- [ ] Cumple [`ui-ux-pro`](../../.claude/skills/ui-ux-pro/SKILL.md), la [guía de UI](../../docs/guides/ui.md) y `AGENTS.md` (sin comentarios, JSX compacto, nombres en inglés, textos en español).
- [ ] `pnpm check` en verde.

## Cómo

- Jerarquía `page.tsx → View → Sections → Components → @mitay/ui`; estructura por pantalla de [ADR-0010](../../docs/adr/0010-presentation-by-screen.md): componentes de negocio (DishCard, ScheduleEditor, OpenStatusSwitch…) en `presentation/<screen>/components`, o en `presentation/shared` si los usan varias pantallas.
- Los fixtures se tipan con tipos locales de `presentation`, con nombres y forma pensados para coincidir con los futuros tipos de `@mitay/core`, de modo que conectar datos reales sea solo cambiar la fuente.
- Estado local con `useState` en los hooks de cada pantalla (`presentation/<screen>/hooks`); sin llamadas de red, sin `@mitay/api-client` ni lógica en `core`.
- Se maqueta por bloques, en este orden sugerido: acceso → shell y dashboard → carta → avisos → configuración y onboarding → campañas → importador.
- Validar cada bloque con capturas de Playwright en móvil y escritorio.

## Avance

- [x] Bloque 0 · Layout de baja fidelidad: `DashboardTemplate` en `@mitay/ui/templates` compuesto por `Sidebar` y `Topbar` (organisms) y `SidebarNavItem` (molecule), con sidebar fija en escritorio y menú lateral en móvil; `ErpLayout` con la navegación del ERP y rutas `/`, `/orders` (retirada el 2026-11-30), `/catalog`, `/campaigns`, `/restaurant`, `/account` con un contenedor de marcador por página.
- [x] Iconos de navegación con `lucide-react` (catalog, en `packages/ui` y las tres apps).
- [x] Marca `AppBrand` (logo, nombre y app) y sidebar colapsable en escritorio con `useSidebarCollapsed` (se recuerda en `localStorage`): botón de panel junto a la marca; encogido, el logo se cambia por el botón al pasar el cursor; atajo `Ctrl + B`.
- [x] Bloque 1 · Mi restaurante: layout con pestañas (`PageTabs`) y pestaña Perfil completa; Horario, Marca y Cobertura como marcadores. Nuevos en `@mitay/ui`: `card`, `skeleton`, `empty-state`; en `@mitay/utils`: `formatPeruvianPhone`, `toWhatsAppUrl`; hook `usePreviewState` para `?state=`.
- [x] Bloque 2 · Edición del perfil (`/restaurant/edit`): kit de formularios en `@mitay/ui` (`input`, `textarea`, `select`, `label`, `form-field`, `password-input`), validaciones estándar en `@mitay/core/shared-kernel` y esquema `restaurantProfileSchema`. Dependencias nuevas (catalog): `react-hook-form`, `zod`, `@hookform/resolvers`, ya previstas en FND-03.
- [x] Bloque 3 · Horario (`/restaurant/schedule`): `Switch` (botón `role="switch"` propio), `Checkbox` y `Popover` (Radix) en `@mitay/ui`; `FormActionsBar` compartida en `restaurant/presentation/shared`.
- [x] Bloque 4 · Marca (`/restaurant/branding`): `ImageDropzone` en `@mitay/ui/organisms`, reglas de imagen y contraste en `@mitay/core/restaurant`, tarjeta "Así te verán" con logo, portada y `--brand-primary` (también en Perfil y Horario).
- [x] Bloque 5 · Cobertura (`/restaurant/delivery`): `MapPicker` (Leaflet + OSM, carga solo en cliente con skeleton), radio con círculo, "Usar mi ubicación" y resumen de distritos alcanzados (`isWithinDeliveryRadius`).
- [x] Bloque 6 · Mi carta (`/catalog`): búsqueda, filtros por estado y categoría, interruptor agotado/disponible, "Reactivar todos", diálogo de categorías (crear, renombrar, ↑↓, eliminar) y confirmaciones. Nuevos en `@mitay/ui`: `Dialog`, `ConfirmDialog`, `DropdownMenu`. Dominio en `@mitay/core/catalog`.
- [x] Bloque 7 · Formulario del plato (`/catalog/dishes/new` y `/catalog/dishes/[id]`). `FormActionsBar` sube a `apps/erp/src/shared/components` y la previsualización local de imágenes a `apps/erp/src/shared/hooks/useLocalImageField` (los usan `restaurant` y `catalog`).
- [x] Bloque 8 · Subir carta (`/catalog/import`, botón "Subir carta" en Mi carta): lectura local de PDF digital con `pdfjs-dist` (sin OCR), revisión editable por categoría y confirmación simulada. Nuevo en `@mitay/ui`: `FileDropzone`. Primera carpeta `infrastructure/` en una app, para adaptadores que necesitan el navegador (ver [CAT-03](../CAT-03-pdf-extractor/spec.md)).
- [x] Bloque 9 · Vista grilla (por defecto) o lista en Mi carta y en la revisión de Subir carta (`ViewModeToggle` + `useViewMode` en `catalog/presentation/shared`); preferencia en cookie leída en el servidor para evitar el parpadeo.
- [x] Bloque 10 · Campañas (`/campaigns`, `/campaigns/new`, `/campaigns/[id]`): grilla con filtros por estado, formulario con atajos de fechas y vista previa, duplicar/repetir, finalizar ahora. Nuevos: módulo `core/campaigns`, `shared-kernel/calendarDate`, `FilterChip` compartido en la app (ver [CAT-05](../CAT-05-campaigns/spec.md)).
- [x] Retirada la pantalla "Pedidos" (`/orders`) y su ítem del menú: el resumen de pedidos iniciados va en Inicio ([REST-05](../REST-05-metrics/spec.md)); ver la decisión en [NOT-01](../NOT-01-live-orders/spec.md).
- [x] Bloque 11 · Mi cuenta (`/account`): datos de la cuenta, cambio de contraseña con requisitos en vivo, aviso para cuentas Google, plan Free, cerrar sesión (aquí y en todos los dispositivos) y eliminar cuenta con confirmación escrita. Nuevos: módulo `core/identity` y `shared-kernel/plan` (ver [AUTH-04](../AUTH-04-password-management/spec.md)).
- [x] Bloque 12 · Inicio (`/`): saludo con estado del local, gráfico de pedidos iniciados de los últimos 30 días (barras CSS) y accesos a Mi carta y Campañas. Nuevos: módulo `core/analytics` y `readRequestTime` en `apps/erp/src/shared/server` (ver [REST-05](../REST-05-metrics/spec.md)).
- [x] Logo oficial: versiones SVG `sm`, `md` y `xl` en `packages/ui/src/assets/brand/`, componente `Logo` en `@mitay/ui` (usado por `AppBrand`) e íconos de las tres apps (`favicon.ico`, `icon.svg`, `apple-icon.png`). Guía en [ui.md](../../docs/guides/ui.md#logo).
- [x] Sidebar: hover en coral suave (`sidebar-accent`) e ítem activo relleno en terracota (`sidebar-primary` + `sidebar-primary-foreground`, contraste AA), sin morado ni sombra. Se probó un sidebar flotante y se descartó: el sidebar sigue fijo.
- [x] `ThemeToggle` como interruptor (`role="switch"`) con sol y luna y una perilla que se desliza, en lugar del botón "Modo oscuro"; lo usan las tres apps.
- [x] Bloque 13 · Topbar: solo avisos, tema y usuario (también en móvil). Campana con contador de no leídos y panel tipo Facebook (filtros Todas / No leídas / Leídas, tiempo relativo, marcar uno al abrirlo o todos). Menú de usuario con nombre y correo, Mi cuenta, Mi restaurante y Cerrar sesión, que pide confirmación (`SignOutConfirmDialog`, también en Mi cuenta) y lleva a la web (`NEXT_PUBLIC_WEB_URL`, por defecto `http://localhost:3000`). Nuevos: módulo `core/notifications` y `formatRelativeTime` en `@mitay/utils`.
- [x] Bloque 14 · Tarjeta de estado del local al pie del sidebar (`RestaurantStatusCard`), en lugar de "Tu restaurante": logo o iniciales con el color de marca, nombre, estado calculado ("Abierto · cierra 16:00", "Cerrado · abre 18:00", "Cerrado por hoy", "Cerrado temporalmente") que se actualiza cada minuto. Sin interruptor ni enlace a la ficha pública. Encogido: solo el logo con un punto de color. Regla en `getRestaurantOpenStatus` (`core/restaurant`), compartida con Inicio y la vista previa de Mi restaurante.
- [x] Bloque 15 · Promoción de la app MITAY (app del cliente, aún sin publicar): tarjeta al final de Inicio ("Tus clientes te encuentran en la app MITAY") con QR real y botones de Google Play y App Store en "Muy pronto"; se oculta con ✕ y se recuerda en la cookie `mitay-app-promo-dismissed`, leída en el servidor para evitar el parpadeo. En móvil no muestra el QR. Ítem "Descargar la app MITAY" en el menú de usuario, que abre un modal con el mismo QR. El QR apunta a `${NEXT_PUBLIC_WEB_URL}/app` (página por crear en web) y lleva el ícono de MITAY al centro; usa negro sobre blanco fijos (no tokens) para que se pueda escanear en tema oscuro. Las tiendas se activan con `NEXT_PUBLIC_GOOGLE_PLAY_URL` y `NEXT_PUBLIC_APP_STORE_URL`. Dependencia nueva (catalog): `qrcode.react` 4.2 en `erp`.
- [x] Bloque 16 · QR del local para las mesas: tarjeta "Tu QR para las mesas" arriba en Inicio con el botón "Imprimir cartel", que abre `/table-qr` (fuera del grupo `(dashboard)`, `TableQrView` en `restaurant`). Cartel A4 (210 × 297 mm exactos al imprimir con `window.print()`; `@page` sin márgenes y la barra oculta con `print:hidden`): logo o iniciales y nombre del local, "Escanea y pide desde tu celular", QR grande con el ícono de MITAY, 3 pasos (escanea, elige, envía por WhatsApp) y pie "Encuéntranos en la app MITAY". El QR apunta a la ficha pública `${NEXT_PUBLIC_WEB_URL}/<ciudad>/restaurantes/<slug>` (`getPublicRestaurantPath` en `core/restaurant`), que será Universal Link / App Link: abre la app en el local si está instalada y, si no, la carta en la web. Tipografía en unidades `cqw` para que la vista previa escale en móvil; colores de impresión fijos (no tokens) para que salga igual en tema oscuro. `MitayQrCode` compartido en `apps/erp/src/shared/components`.
- [x] Título de pestaña fijo por app, sin la ruta: `Mitay | Restaurante` (erp), `Mitay | Admin` (admin), `Mitay` (web).
- [ ] Pendiente para alta fidelidad: `sheet` de FND-03 para el menú móvil.

## Fuera de alcance

- Conexión al backend, autenticación real, persistencia y reglas de dominio en `@mitay/core` (van en cada spec funcional).
- Mapa interactivo de cobertura (REST-04 depende de ADR 0007): se maqueta un contenedor reservado.
- Subida real de imágenes y PDF (ADR 0006): solo la UI del dropzone.
- Pedidos en vivo, lista o detalle de pedidos (NOT-01 fuera del MVP).
- Pantallas de `admin` y `web`.
