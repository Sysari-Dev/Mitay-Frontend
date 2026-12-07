# AUTH-01 · Registro e inicio de sesión

| Estado | Apps | Módulo | Fase | Depende de |
|---|---|---|---|---|
| 🟡 Login, registro y verificación del ERP y login del admin con UI lista; falta backend | erp, admin | identity | 1 · Acceso y presencia pública | FND-03, FND-05, AUTH-03 |

## Objetivo

Que un restaurante cree su cuenta e ingrese al ERP con correo y contraseña, y que el equipo de Sysari ingrese al Admin.

## Rutas y pantallas

- erp: `/login` → `LoginView`, `/register` → `RegisterView`, `/verify-email?email=` → `VerifyEmailView`
- admin: `/q7x2m9k4` → `LoginView` (ruta difícil de adivinar; `/login` no existe y da 404). Sin registro ni recuperación: las cuentas admin se crean internamente

## Criterios de aceptación

- [ ] Validación con Zod: correo válido, contraseña de 8+ caracteres con letra y número
- [ ] Mostrar/ocultar contraseña, estado de carga y errores del backend en español
- [ ] Registro (solo erp) en 2 pasos más verificación del correo: restaurante (RUC, razón social, nombre comercial, distrito, dirección, WhatsApp de pedidos), cuenta del OWNER (nombre, celular, correo, contraseña, términos) y código de 6 dígitos. Ver «Modelo de cuenta»
- [ ] Tras verificar el correo, queda con sesión iniciada y entra al panel (luego, al onboarding del perfil, REST-01)
- [ ] Tras ingresar, redirige a `/` o a la ruta que intentaba abrir
- [ ] Un usuario con rol incorrecto no puede ingresar a otra app (restaurante → admin)

## Cómo

- `core/identity/domain`: `isStrongPassword` y `getPasswordChecks` (ya existen, creados en AUTH-04 · Mi cuenta), tipos `Role` (`client`, `restaurant`, `admin`), `Credentials`.
- `core/identity/application`: `login`, `register` + puerto `AuthRepository`.
- UI: `LoginForm`, `RegisterForm` en `presentation/login/sections` y `presentation/register/sections`.

## Avance

- [x] Login del ERP maquetado (`/login`, fuera de `(dashboard)`): panel de marca coral vivo y minimalista (degradado coral con un brillo cálido y dos círculos, titular, tarjeta estática de "Nuevo pedido por WhatsApp" y tres beneficios cortos; en tema oscuro pasa a negro AMOLED con un brillo coral intenso; en móvil, franja de cabecera), compartido con el registro en `presentation/shared/components/AuthLayout`, formulario con correo y contraseña, mostrar/ocultar contraseña, "¿Olvidaste tu contraseña?", "Continuar con Google" (simulado) y enlace a registro. Validación con `loginSchema` (`core/identity`): correo válido y contraseña obligatoria; la fuerza de la contraseña solo se exige al registrarse. Ingreso simulado (1,1 s, "Ingresando…") que lleva a `/`. Con `?state=error` en desarrollo simula "Correo o contraseña incorrectos" y devuelve el foco a la contraseña. El panel de marca usa colores fijos propios con una variante para tema oscuro (`presentation/shared/brandPanel.ts`).
- [x] La web (`Soy restaurante`, `Ingresar al panel`) lleva a `${NEXT_PUBLIC_ERP_URL}/login`.
- [x] Registro del ERP maquetado (`/register`) según el contrato acordado con backend: 2 pasos con indicador de 3 etapas (Tu restaurante · Tu cuenta · Verifica tu correo), validación por paso (`registerSchema`, `REGISTER_STEP_FIELDS`) con foco al primer campo inválido y datos que se conservan al volver. "Crear mi restaurante" arma el payload con `toRestaurantRegistrationRequest`, simula 1,3 s y lleva a `/verify-email?email=` con `replace` (no se vuelve al formulario con "Atrás"; si se vuelve a abrir `/register`, aparece limpio). Ubicación con selector en cascada región → provincia → distrito (`shared/components/ServiceAreaFields`, reglas en `@mitay/core/shared-kernel` `serviceArea`), datos desde `shared/fixtures/serviceAreaFixture`. Editar perfil usa el mismo selector y reconstruye la ruta desde el distrito guardado.
- [x] Verificación del correo (`/verify-email`): muestra el correo completo, campo de código numérico (`autoComplete="one-time-code"`, solo dígitos), "Verificar y entrar" que simula 1,1 s y entra a `/` con sesión. "Reenviar código" se habilita a los 60 s, avisa en una región `aria-live` y devuelve el foco al código.
- [x] Estados simulados en desarrollo: `/register?state=error` (RUC ya registrado → paso 1), `/register?state=email-taken` (correo ya registrado → paso 2), `/verify-email?state=error` (código incorrecto), `/verify-email?state=expired` (código vencido), `/login?state=unverified` (correo sin verificar → `/verify-email`).
- [x] Login del admin maquetado en `/q7x2m9k4`: minimalista, formulario centrado en una tarjeta con logo, "MITAY Admin" y aviso de acceso restringido; solo correo y contraseña (sin "¿Olvidaste tu contraseña?", Google ni registro). Validación con `loginSchema`; ingreso simulado (1,1 s) que lleva a `/`. Con `?state=error` en desarrollo simula "Correo o contraseña incorrectos", borra la contraseña y devuelve el foco ahí. Toda la app admin lleva `robots: noindex, nofollow`. Se agregaron a `admin` `react-hook-form`, `@hookform/resolvers` y `zod` (ya estaban en el catalog).
- [ ] `/forgot-password` del ERP.
- [ ] Proteger las rutas del admin con sesión y rol `admin` (AUTH-03): hoy `/` del admin se abre sin ingresar. La ruta oculta no es una medida de seguridad por sí sola; el backend debe limitar intentos y registrar los accesos.

## Modelo de cuenta (acordado con backend, MVP)

Cada persona tiene su propia cuenta y pertenece a **un** restaurante con un rol (`RESTAURANT_USER` con `restaurant_id` y rol). Quien registra el restaurante queda como **OWNER**. Para el MVP no hay gestión de personal (MANAGER, OPERATOR) ni varios locales por dueño. Las cuentas de cliente (app) son aparte, aunque usen el mismo correo. El registro lo orquesta el módulo `partner`: crea el restaurante y pide a `auth` que cree al OWNER. No se usa una API de SUNAT: el RUC se valida solo por formato y dígito verificador; si hace falta, un admin lo revisa a mano.

Decisiones del MVP: el restaurante queda activo de inmediato para usar el panel, pero no aparece en el directorio hasta completar su perfil; un admin puede suspenderlo. Un solo OWNER por restaurante, sin transferencia. Un RUC = un restaurante; un correo = una cuenta.

### Campos por paso

| Paso | Campo | Regla (`core`) |
|---|---|---|
| 1 · Tu restaurante | `ruc` | 11 dígitos, prefijo 10/15/16/17/20 y dígito verificador (`isValidRuc`) |
| | `businessName` | Razón social, 3–200 caracteres |
| | `tradeName` | Nombre comercial (el que ven los clientes), 2–150 |
| | `regionId` → `provinceId` → `districtId` | En cascada: provincia se activa al elegir la región y distrito al elegir la provincia; cambiar un nivel limpia los de abajo y, si hay una sola opción, se elige sola. Solo aparecen distritos disponibles (ADM-02). Al backend se envía solo `districtId` |
| | `addressLine` | Dirección con referencia, 5–255 |
| | `whatsappPhone` | Celular peruano `9XXXXXXXX` (se quita `+51` y espacios) |
| 2 · Tu cuenta | `ownerFullName` | 2–150, solo letras, espacios y apóstrofos |
| | `ownerPhone` | Celular peruano; casilla para copiar el WhatsApp de pedidos |
| | `email` | Correo válido, en minúsculas, máx. 150 |
| | `password` | 8–72 caracteres, con letra y número |
| | `acceptsTerms` | Obligatorio (`true`) |
| 3 · Verifica tu correo | `code` | 6 dígitos |

### Contrato API

`POST /partner/restaurants/register` (tipo `RestaurantRegistrationRequest`)

```json
{
  "restaurant": { "ruc": "20601234565", "businessName": "Inversiones Doña Juana S.A.C.", "tradeName": "Picantería Doña Juana", "districtId": "uuid-del-distrito", "addressLine": "Jr. Arequipa 123", "whatsappPhone": "987654321" },
  "owner": { "fullName": "Rosa Quispe Huamán", "phone": "987654321", "email": "rosa@donajuana.pe", "password": "********", "acceptsTerms": true }
}
```

- `201 { "email": "...", "verificationRequired": true }`: sin sesión; envía el código al correo.
- `409 { "code": "RUC_TAKEN" }` / `409 { "code": "EMAIL_TAKEN" }`: el front vuelve al paso del campo y muestra el error ahí.
- `422` con errores por campo.

`POST /auth/verify-email { "email", "code" }` → `200` con la misma sesión que `/auth/login`; `400 INVALID_CODE` o `400 CODE_EXPIRED`.

`POST /auth/resend-verification { "email" }` → `204` (el front deja reenviar cada 60 s; `429` si se excede el límite).

`POST /auth/login` con correo sin verificar → `403 EMAIL_NOT_VERIFIED`; el front lleva a `/verify-email`.

`GET /cities/{cityId}/districts` → `[{ "id", "name" }]`.

### Por confirmar con backend

- Que guarden razón social (`businessName`) y nombre comercial (`tradeName`) por separado.

## Fuera de alcance

- Registro de clientes finales (app mobile).
