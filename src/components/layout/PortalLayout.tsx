import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../../features/auth/authContext';
import { ROUTES } from '../../config/routes';
import { Icon } from '../ui/Icon';

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  [
    'flex items-center gap-1.5 rounded-md px-3 py-2 text-data font-medium transition',
    isActive ? 'bg-brand-600 text-white' : 'text-content-muted hover:bg-surface-sunken',
  ].join(' ');

export function PortalLayout() {
  const { me, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate(ROUTES.login, { replace: true });
  };

  return (
    <div className="min-h-screen bg-canvas">
      <header className="border-b border-border bg-surface">
        <div className="mx-auto flex w-full max-w-3xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2 text-base font-bold text-content">
            <Icon name="pets" className="text-brand-500" />
            Mi portal
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden text-data text-content-muted sm:inline">
              {me ? `${me.nombres} ${me.apellidos}` : ''}
            </span>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-md px-3 py-2 text-data font-medium text-content-muted transition hover:bg-surface-sunken"
            >
              <Icon name="logout" className="text-[20px]" />
              Salir
            </button>
          </div>
        </div>
        <nav className="mx-auto flex w-full max-w-3xl gap-1 overflow-x-auto px-3 pb-2">
          <NavLink to={ROUTES.home} end className={navLinkClass}>
            <Icon name="home" className="text-[20px]" />
            Inicio
          </NavLink>
          <NavLink to={ROUTES.citas} className={navLinkClass}>
            <Icon name="calendar_month" className="text-[20px]" />
            Citas
          </NavLink>
          <NavLink to={ROUTES.facturas} className={navLinkClass}>
            <Icon name="receipt_long" className="text-[20px]" />
            Facturas
          </NavLink>
          <NavLink to={ROUTES.recetas} className={navLinkClass}>
            <Icon name="medication" className="text-[20px]" />
            Recetas
          </NavLink>
        </nav>
      </header>

      <main className="mx-auto w-full max-w-3xl p-4">
        <Outlet />
      </main>
    </div>
  );
}
