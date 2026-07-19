import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// En dev, proxya /api y /health al backend conservando el Host (para resolver el tenant por
// subdominio). El target sale de VITE_DEV_API_TARGET (default localhost:5081).
const apiTarget = process.env.VITE_DEV_API_TARGET ?? 'http://localhost:5081';

export default defineConfig({
  // El portal se sirve bajo la ruta /portal del subdominio de la clínica
  // (Caddy: handle_path /portal/*). La base alinea las URLs de los assets y del router.
  base: '/portal/',
  plugins: [react()],
  server: {
    host: true,
    // Dev: aceptar subdominios de clínica (clinicaX.localhost) para probar el tenant.
    allowedHosts: true,
    proxy: {
      '/api': { target: apiTarget, changeOrigin: false },
      '/health': { target: apiTarget, changeOrigin: false },
    },
  },
});
