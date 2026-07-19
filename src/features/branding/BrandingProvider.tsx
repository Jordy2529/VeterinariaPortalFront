import { useEffect, type ReactNode } from 'react';
import { apiClient, type ApiEnvelope } from '../../services/apiClient';
import { endpoints } from '../../services/endpoints';
import { brandRampChannels } from './brandRamp';
import type { Branding } from './types';

/**
 * Carga el branding del tenant (resuelto por subdominio) y aplica su color primario a los tokens
 * `--brand-*` en runtime. Best-effort: si falla, el portal usa la marca por defecto.
 */
export function BrandingProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    let active = true;

    apiClient
      .get<ApiEnvelope<Branding>>(endpoints.branding)
      .then(({ data }) => {
        if (!active || !data.success || !data.data) return;
        const branding = data.data;
        if (branding.color_primario) {
          const ramp = brandRampChannels(branding.color_primario);
          if (ramp) {
            for (const [stop, channels] of Object.entries(ramp)) {
              document.documentElement.style.setProperty(`--brand-${stop}`, channels);
            }
          }
        }
        document.title = branding.name ? `${branding.name} · Portal` : 'Portal — Veniva Vet';
      })
      .catch(() => {
        /* branding es best-effort; el portal funciona igual sin él */
      });

    return () => {
      active = false;
    };
  }, []);

  return <>{children}</>;
}
