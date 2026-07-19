import { AxiosError } from 'axios';
import type { ApiEnvelope } from './apiClient';

/** Mensaje legible desde un error de axios (envelope del backend) o un fallback. */
export function apiError(err: unknown, fallback: string): string {
  if (err instanceof AxiosError) {
    const data = err.response?.data as ApiEnvelope<unknown> | undefined;
    if (data?.mensaje_respuesta) return data.mensaje_respuesta;
  }
  if (err instanceof Error && err.message) return err.message;
  return fallback;
}
