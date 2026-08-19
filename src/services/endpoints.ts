/** Mapa central de rutas del API del portal — CERO URLs literales en componentes. */
export const endpoints = {
  branding: '/tenant/branding',
  portal: {
    requestOtp: '/portal/auth/request-otp',
    verifyOtp: '/portal/auth/verify-otp',
    refresh: '/portal/auth/refresh',
    logout: '/portal/auth/logout',
    me: '/portal/me',
    carnet: (pacienteId: number | string) => `/portal/pacientes/${pacienteId}/carnet`,
    citas: '/portal/citas',
    facturas: '/portal/facturas',
    recetas: '/portal/recetas',
  },
} as const;
