import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../features/auth/authContext';
import { ROUTES } from '../config/routes';
import { Spinner } from './ui/Spinner';

/** Guarda del portal: mientras carga muestra spinner; sin sesión, manda al login. */
export function ProtectedRoute() {
  const { me, loading } = useAuth();
  if (loading) {
    return (
      <div className="grid min-h-screen place-items-center">
        <Spinner className="h-8 w-8" />
      </div>
    );
  }
  if (!me) return <Navigate to={ROUTES.login} replace />;
  return <Outlet />;
}
