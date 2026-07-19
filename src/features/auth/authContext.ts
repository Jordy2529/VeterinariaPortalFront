import { createContext, useContext } from 'react';
import type { PortalMe } from '../portal/types';

export interface AuthState {
  me: PortalMe | null;
  loading: boolean;
  setSession: (me: PortalMe) => void;
  logout: () => Promise<void>;
}

export const AuthContext = createContext<AuthState | undefined>(undefined);

export function useAuth(): AuthState {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth debe usarse dentro de AuthProvider');
  return ctx;
}
