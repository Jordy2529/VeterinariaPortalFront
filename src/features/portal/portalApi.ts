import type { AxiosResponse } from 'axios';
import { apiClient, envelopeData, type ApiEnvelope } from '../../services/apiClient';
import { endpoints } from '../../services/endpoints';
import type { PortalCarnet, PortalCita, PortalFactura, PortalMe, PortalReceta } from './types';

async function unwrap<T>(promise: Promise<AxiosResponse<ApiEnvelope<T>>>): Promise<T> {
  const { data } = await promise;
  return envelopeData(data);
}

async function ok(promise: Promise<AxiosResponse<ApiEnvelope<unknown>>>): Promise<void> {
  await promise;
}

/** API del portal del dueño (M16). CERO URLs literales: todo sale de `endpoints`. */
export const portalApi = {
  // Auth passwordless (OTP por correo)
  requestOtp: (email: string) => ok(apiClient.post(endpoints.portal.requestOtp, { email })),
  verifyOtp: (email: string, code: string) =>
    unwrap<PortalMe>(apiClient.post(endpoints.portal.verifyOtp, { email, code })),
  logout: () => ok(apiClient.post(endpoints.portal.logout)),

  // Datos (owner-scoped, solo lectura)
  me: () => unwrap<PortalMe>(apiClient.get(endpoints.portal.me)),
  carnet: (pacienteId: number | string) => unwrap<PortalCarnet>(apiClient.get(endpoints.portal.carnet(pacienteId))),
  citas: () => unwrap<PortalCita[]>(apiClient.get(endpoints.portal.citas)),
  facturas: () => unwrap<PortalFactura[]>(apiClient.get(endpoints.portal.facturas)),
  recetas: () => unwrap<PortalReceta[]>(apiClient.get(endpoints.portal.recetas)),
};
