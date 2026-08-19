import axios, { type AxiosError, type InternalAxiosRequestConfig } from 'axios';
import { env } from '../config/env';
import { endpoints } from './endpoints';

/** Envelope uniforme del backend: el front lee `data` y actúa por `codigo_respuesta`. */
export interface ApiEnvelope<T> {
  success: boolean;
  codigo_respuesta: string;
  mensaje_respuesta: string;
  data: T | null;
  errors: string[] | null;
}

/** Instancia única: cookie HttpOnly del portal (withCredentials), sin header Authorization. */
export const apiClient = axios.create({
  baseURL: env.apiBaseUrl,
  withCredentials: true,
  headers: { 'Content-Type': 'application/json' },
});

/**
 * Se avisa a la app cuando la sesión murió de verdad — es decir, cuando ni siquiera el refresh la pudo
 * recuperar. El guard de ruta manda al login a partir de eso.
 */
let onUnauthorized: (() => void) | null = null;
export function setUnauthorizedHandler(handler: (() => void) | null) {
  onUnauthorized = handler;
}

/**
 * Refresh en vuelo, compartido. Si tres pantallas piden datos a la vez y las tres reciben 401, deben
 * esperar UN solo refresh: lanzar tres rotaría el token tres veces y la detección de reuso del backend
 * lo leería como robo, revocando la sesión entera del dueño.
 */
let refreshPromise: Promise<unknown> | null = null;

// Ante 401 (fuera de /portal/auth/*), intenta refrescar una vez y reintenta la request original. El
// access dura 15 minutos: sin esto, el dueño volvía a pedir OTP por correo cada vez que se le vencía.
apiClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const original = error.config as (InternalAxiosRequestConfig & { _retry?: boolean }) | undefined;
    // El propio refresh (y el login) viven bajo /portal/auth/: si fallan, no hay nada que reintentar.
    const isAuthCall = original?.url?.includes('/portal/auth/') ?? false;

    if (error.response?.status === 401 && original && !original._retry && !isAuthCall) {
      original._retry = true;
      try {
        refreshPromise ??= apiClient.post(endpoints.portal.refresh);
        await refreshPromise;
      } catch {
        // El refresh tampoco sirvió (expirado, revocado, o la clínica perdió la feature): a re-login.
        onUnauthorized?.();
        return Promise.reject(error);
      } finally {
        refreshPromise = null;
      }
      // El reintento va FUERA del try: si falla por otra cosa (500, red), es un error de esa petición,
      // no una sesión muerta — deslogear al dueño ahí sería castigarlo por un fallo del servidor.
      return apiClient(original);
    }

    if (error.response?.status === 401 && !isAuthCall) onUnauthorized?.();
    return Promise.reject(error);
  },
);

/** Extrae el payload del envelope o lanza con el mensaje del backend. */
export function envelopeData<T>(payload: ApiEnvelope<T>): T {
  if (!payload.success || payload.data === null) {
    throw new Error(payload.mensaje_respuesta || 'Ocurrió un error.');
  }
  return payload.data;
}
