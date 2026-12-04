# AUTH-04 · Gestión de contraseñas y Mi cuenta

| Estado | Apps | Módulo | Fase | Depende de |
|---|---|---|---|---|
| 🟡 En progreso | erp, admin | identity | 1 · Acceso y presencia pública | AUTH-01 |

## Objetivo

Recuperar el acceso por correo, cambiar la contraseña con la sesión activa y administrar la cuenta desde **Mi cuenta**.

## Rutas y pantallas

- `/forgot-password` → `ForgotPasswordView`
- `/reset-password?token=` → `ResetPasswordView`
- `/account` → `AccountView` (Mi cuenta)

## Criterios de aceptación

### Mi cuenta (`/account`) · 🔵 UI lista

- [x] Datos de la cuenta, solo lectura: nombre del titular, correo y con qué ingresa (correo y contraseña o Google). Cambiar el correo queda fuera del MVP
- [x] Cambio de contraseña: actual + nueva + confirmación, requisitos en vivo (8+ caracteres, letra y número), la nueva distinta de la actual; al guardar avisa que se cerraron las demás sesiones
- [x] Cuentas de Google (AUTH-02): sin formulario; se indica que la contraseña se administra en Google
- [x] Plan actual: solo **Free**, con lo que incluye. No se menciona Plus: no existirá ni estará a la venta hasta consolidar usuarios
- [x] Cerrar sesión y cerrar sesión en todos los dispositivos (con confirmación)
- [x] Eliminar cuenta: borra todos los datos (restaurante, carta, campañas, métricas y acceso); exige escribir **ELIMINAR**; no se puede deshacer
- [x] Estados de carga y error (`?state=`); vista previa de cuenta Google con `?provider=google` (solo desarrollo)

### Mi cuenta del admin (`/account` en admin) · 🔵 UI lista

- [x] Datos de la cuenta, solo lectura: nombre, correo y rol (Administrador). Para cambiarlos se pide a otro administrador de Sysari (las cuentas admin se crean internamente)
- [x] Cambio de contraseña igual que en el ERP (actual + nueva + confirmación, requisitos en vivo); `?state=error` en desarrollo simula "La contraseña actual no es correcta" con foco en ese campo
- [x] Sin plan, eliminar cuenta ni Google: no aplican al equipo de Sysari. Cerrar sesión está en el menú de usuario de la barra superior
- [ ] `PasswordChecklist` está duplicado en erp y admin: depende de `@mitay/core`, así que no puede ir a `@mitay/ui`. Si aparece una tercera copia, pasar a `@mitay/ui` una versión que reciba los requisitos ya evaluados

### Recuperación de acceso · ⏸ En espera del flujo del backend

- [ ] Solicitud por correo con mensaje neutro (no revela si el correo existe)
- [ ] Enlace temporal: si expiró, mensaje claro y opción de pedir otro

## Cómo

- `core/identity/domain`: `getPasswordChecks`, `isStrongPassword` (los reutiliza AUTH-01), `newPasswordSchema`, `changePasswordSchema`, `canChangePassword`, `isAccountDeletionConfirmed`; tipo `Account` con `provider: 'password' | 'google'` y `plan`.
- `shared-kernel/plan`: `PlanId` (`free` | `plus`) y `DEFAULT_PLAN`.
- Pantalla en `apps/erp/src/modules/identity/presentation/account/`: sections `AccountDetailsSection`, `PasswordSection`, `PlanSection`, `SessionsSection`, `DeleteAccountSection`; components `PasswordChecklist` y `DeleteAccountDialog`.
- Cerrar sesión redirige a `/login` (se construye en AUTH-01). Eliminar muestra la confirmación final en la misma pantalla.

## Contrato API (propuesto, acordar con backend)

| Método | Ruta | Uso |
|---|---|---|
| GET | `/auth/me` | Nombre, correo, `provider` y `plan` |
| PATCH | `/auth/password` | Cambio con sesión activa; cierra las demás sesiones |
| POST | `/auth/logout` | Cierra la sesión actual |
| POST | `/auth/logout-all` | Cierra todas las sesiones (revoca los refresh tokens) |
| DELETE | `/auth/me` | Elimina la cuenta y **todos** sus datos (restaurante, carta, campañas, métricas). Las métricas globales de Sysari solo conservan datos anónimos |
| POST | `/auth/password/forgot` | Envía enlace de recuperación |
| POST | `/auth/password/reset` | Nueva contraseña con token |
