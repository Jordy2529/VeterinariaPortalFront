import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './index.css';
import App from './App';
import { AuthProvider } from './features/auth/AuthProvider';
import { BrandingProvider } from './features/branding/BrandingProvider';

// El basename sale de la base de Vite (import.meta.env.BASE_URL = '/portal/'), así el
// router y los assets quedan sincronizados. Con base '/' (dev suelto) queda sin basename.
const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || undefined;

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter basename={basename}>
      <BrandingProvider>
        <AuthProvider>
          <App />
        </AuthProvider>
      </BrandingProvider>
    </BrowserRouter>
  </StrictMode>,
);
