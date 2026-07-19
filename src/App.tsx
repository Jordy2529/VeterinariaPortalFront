import { Navigate, Route, Routes } from 'react-router-dom';
import { ROUTES } from './config/routes';
import { ProtectedRoute } from './components/ProtectedRoute';
import { PortalLayout } from './components/layout/PortalLayout';
import { LoginPage } from './pages/LoginPage';
import { HomePage } from './pages/HomePage';
import { CarnetPage } from './pages/CarnetPage';
import { CitasPage } from './pages/CitasPage';
import { FacturasPage } from './pages/FacturasPage';
import { RecetasPage } from './pages/RecetasPage';

export default function App() {
  return (
    <Routes>
      <Route path={ROUTES.login} element={<LoginPage />} />
      <Route element={<ProtectedRoute />}>
        <Route element={<PortalLayout />}>
          <Route path={ROUTES.home} element={<HomePage />} />
          <Route path={ROUTES.carnet} element={<CarnetPage />} />
          <Route path={ROUTES.citas} element={<CitasPage />} />
          <Route path={ROUTES.facturas} element={<FacturasPage />} />
          <Route path={ROUTES.recetas} element={<RecetasPage />} />
        </Route>
      </Route>
      <Route path="*" element={<Navigate to={ROUTES.home} replace />} />
    </Routes>
  );
}
