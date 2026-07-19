import axios, { type AxiosError } from 'axios';
import { env } from '../config/env';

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

// El portal no tiene refresh (MVP): ante 401 fuera de /portal/auth/*, la sesión expiró → avisar.
let onUnauthorized: (() => void) | null = null;
export function setUnauthorizedHandler(handler: (() => void) | null) {
  onUnauthorized = handler;
}

apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    const url = error.config?.url ?? '';
    const isAuthCall = url.includes('/portal/auth/');
    if (error.response?.status === 401 && !isAuthCall) {
      onUnauthorized?.();
    }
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
