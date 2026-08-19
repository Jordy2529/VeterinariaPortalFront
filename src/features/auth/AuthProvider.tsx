import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { setUnauthorizedHandler } from '../../services/apiClient';
import { portalApi } from '../portal/portalApi';
import type { PortalMe } from '../portal/types';
import { AuthContext, type AuthState } from './authContext';

/**
 * Bootstrap de sesión del portal: intenta `/portal/me` con la cookie; si responde, hay sesión. El
 * `apiClient` renueva sola la sesión ante un 401 (rota el refresh y reintenta), así que llegar acá
 * significa que el refresh tampoco sirvió: se limpia la sesión y el guard manda al login.
 */
export function AuthProvider({ children }: { children: ReactNode }) {
  const [me, setMe] = useState<PortalMe | null>(null);
  const [loading, setLoading] = useState(true);

  const logout = useCallback(async () => {
    try {
      await portalApi.logout();
    } catch {
      /* logout es idempotente */
    }
    setMe(null);
  }, []);

  useEffect(() => {
    setUnauthorizedHandler(() => setMe(null));
    return () => setUnauthorizedHandler(null);
  }, []);

  useEffect(() => {
    let active = true;
    portalApi
      .me()
      .then((data) => {
        if (active) setMe(data);
      })
      .catch(() => {
        if (active) setMe(null);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const value = useMemo<AuthState>(
    () => ({ me, loading, setSession: (m: PortalMe) => setMe(m), logout }),
    [me, loading, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
