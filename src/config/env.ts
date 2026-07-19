/** Config por entorno (build-time). Nunca secretos en VITE_*. */
export const env = {
  /** Base del API. En prod sirve detrás del mismo dominio del portal: /api/v1. */
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL ?? '/api/v1',
};
