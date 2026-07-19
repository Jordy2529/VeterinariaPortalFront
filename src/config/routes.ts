/** Rutas del portal (centralizadas, sin literales sueltos). */
export const ROUTES = {
  login: '/login',
  home: '/',
  carnet: '/mascotas/:pacienteId/carnet',
  citas: '/citas',
  facturas: '/facturas',
  recetas: '/recetas',
} as const;

export const paths = {
  carnet: (pacienteId: number | string) => `/mascotas/${pacienteId}/carnet`,
} as const;
