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
- **Login passwordless por OTP:** el dueño ingresa su correo → recibe un código → entra. **Sin refresh**
  en el MVP: ante 401 (sesión expirada) el guard manda al login (re-pide OTP).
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

## Estructura

```
src/
  services/   apiClient.ts (axios, sin refresh), endpoints.ts, apiError.ts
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
