# VeterinariaPortalFront — Portal del dueño (Veniva Vet)

SPA del **cliente** (dueño de mascotas) de VetSaaS / Veniva Vet. React + TS + Vite + Tailwind.
Consume el **plano portal** del backend (`/api/v1/portal/*`, M16). Login passwordless por OTP de correo;
solo lectura de lo del dueño (mascotas, carnet, citas, facturas, recetas). Ver `CLAUDE.md`.

```bash
npm install
npm run dev     # Vite (proxy /api → backend, preserva Host para el tenant por subdominio)
npm run build   # tsc -b && vite build
npm run lint    # oxlint
```

Corre en su propio subdominio (`mi.<clínica>`), separado de la app de la clínica y del panel INDATA.
