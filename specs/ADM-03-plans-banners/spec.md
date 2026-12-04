# ADM-03 · Gestor de publicidad y planes

| Estado | Apps | Módulo | Fase | Depende de |
|---|---|---|---|---|
| ⛔ Fuera del MVP | admin | administration | 3 · Operación en vivo, administración y directorio | ADM-01, ADM-02 |

## Decisión (2026-12-04)

Se **retira del MVP**: el MVP debe ser funcional y operativo, sin módulos que no se usarán al lanzar. Se quitan su ruta y su ítem del menú del admin; esta spec se conserva para retomarla después.

## Objetivo

Administrar el plan de cada restaurante y los banners por ciudad. Es el motor de ingresos.

## Planes (decisión 2026-11-30)

Dos planes. En el MVP todos los restaurantes están en **Free**; Plus llega después.

| | Free | Plus |
|---|---|---|
| Carta, perfil, horarios, cobertura | ✓ | ✓ |
| Eventos (campañas, CAT-05) | Limitados (cantidad por definir) | Sin límite |
| Inicio: pedidos iniciados (REST-05) | Últimos 30 días | Sin límite de rango |
| Paneles y analítica | — | Sin límite (platos más pedidos, horas pico, comparativos) |

Pendiente de definir: el límite exacto de eventos en Free (¿activos a la vez o por mes?) y si los "Destacados" (posicionamiento en Recomendados) son parte de Plus o un extra aparte.

## Rutas y pantallas

- `/plans` → `PlansView`
- `/banners` → `BannersView`

## Criterios de aceptación

- [ ] Asignar plan Free o Plus a cada restaurante con fechas de vigencia; al vencer Plus vuelve a Free
- [ ] Vista de qué restaurantes tienen Plus y cuándo vence
- [ ] Banners por ciudad: imagen, enlace, orden y vigencia
- [ ] Destacados alimentan las secciones "Recomendados" de la app y del directorio web (WEB-03), según se decida su relación con Plus

## Contrato API (propuesto, acordar con backend)

| Método | Ruta | Uso |
|---|---|---|
| GET/PUT | `/admin/restaurants/:id/plan` | Plan (`free` \| `plus`) y vigencia |
| GET/POST/PUT/DELETE | `/admin/banners[/:id]` | Banners por ciudad |

El ERP recibe el plan del restaurante en la sesión para aplicar los límites; el backend también los valida.

## Fuera de alcance

- Cobro en línea (los pagos se coordinan fuera del sistema en el MVP).
