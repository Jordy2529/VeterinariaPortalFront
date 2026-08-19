# CLAUDE.md — vetsaas-portal (VeterinariaPortalFront)

**Portal del dueño (cliente)** de VetSaaS / Veniva Vet. React + TypeScript (strict) + Vite + Tailwind.
Es la app **del cliente** (no del staff): el dueño entra a ver **solo lo suyo**. Consume el **plano portal**
del backend `VeterinariaBack` bajo `/api/v1/portal/*` (M16, RF-037). Se sirve en la **ruta `/portal`** del
subdominio de la clínica (`<clínica>.tudominio.com/portal`, vía Caddy `handle_path /portal/*`): el tenant sale
del slug igual que la app del staff, y el plano lo separan la cookie `vp_access` + la policy "Portal". Por eso
la app se compila con `base: '/portal/'` (Vite) y el router usa ese `basename`.

## Reglas clave

- **Actor = dueño (cliente), no staff.** Autenticación por su **propio plano**: token con claim
  `plane="portal"` en cookie HttpOnly `vp_access`. No usa ni ve nada del staff.
- **Login passwordless por OTP:** el dueño ingresa su correo → recibe un código → entra. **Con refresh**
  (cookie propia `vp_refresh`, acotada a `/api/v1/portal/auth`): ante un 401 el `apiClient` rota la sesión
  y reintenta **una** vez; solo si el refresh tampoco sirve se manda al login a re-pedir OTP. El refresh en
  vuelo se **comparte** entre peticiones simultáneas: lanzar varios rotaría el token varias veces y la
  detección de reuso del backend lo leería como robo, revocando la sesión del dueño.
- **Cookies HttpOnly:** `apiClient` (axios) con `withCredentials: true`, sin header Authorization.
- **Cero URLs literales:** todas las rutas del API salen de `src/services/endpoints.ts`.
- **Envelope** `{ success, codigo_respuesta, mensaje_respuesta, data, errors }`: leer `data`, actuar por
  `codigo_respuesta`.
- **Solo lectura.** El portal muestra; no muta datos clínicos. Todo llega owner-scoped del backend
  (RLS por tenant + filtro por `dueno_id` del token).
- **Branding por tenant como dato:** `BrandingProvider` carga `/tenant/branding` y re-tematiza `--brand-*`.
- **Design system compartido** con `VeterinariaFront` (`tokens.css` + `tailwind.config.js`, Montserrat +
  Material Symbols). Copy en español sentence-case, sin emoji. Pensado mobile-first.

## Estado (M16 — portal del dueño)

- **Login** en 2 pantallas (correo → código OTP), sesión por cookie, guard de rutas (`ProtectedRoute`).
- **Inicio:** saludo + tarjetas de **mis mascotas** (`/portal/me`), cada una enlaza a su carnet.
- **Carnet** por mascota (`/portal/pacientes/{id}/carnet`): vacunas/desparasitaciones con badge de
  vencida/próxima.
- **Citas** (`/portal/citas`), **Facturas** (`/portal/facturas`) y **Recetas** (`/portal/recetas`) — listas
  solo-lectura de lo del dueño.
- Capa `features/portal` (portalApi + tipos), `features/auth` (AuthProvider/authContext), `features/branding`.
- **Sesión que sobrevive al vencimiento del access** (backlog §4, cerrado en el backend): el access dura
  15 minutos, así que sin refresh el dueño recibía un correo con código cada vez que se le vencía. Ahora
  el interceptor lo renueva solo. El reintento de la petición original va **fuera** del `try` del refresh:
  si falla por un 500 o por red, es un error de esa petición y no una sesión muerta — deslogear ahí sería
  castigar al dueño por un fallo del servidor.

## Estructura

```
src/
  services/   apiClient.ts (axios + refresh con reintento único), endpoints.ts, apiError.ts
  config/     env.ts (VITE_API_BASE_URL), routes.ts
  features/   auth/ (AuthProvider, authContext), portal/ (portalApi, types), branding/
  components/ ProtectedRoute, layout/PortalLayout, ui/ (Button, Input, Alert, Badge, Icon, Spinner)
  pages/      LoginPage, HomePage, CarnetPage, CitasPage, FacturasPage, RecetasPage
  lib/        format.ts   ·   styles/ tokens.css (design system compartido)
```

## Comandos

```bash
npm install
npm run dev     # Vite; proxya /api y /health al backend (VITE_DEV_API_TARGET, default :5081), preservando el Host
npm run build   # tsc -b && vite build
npm run lint    # oxlint
```

Correr `build` + `lint` en verde antes de commitear. No poner secretos en variables `VITE_*`.
