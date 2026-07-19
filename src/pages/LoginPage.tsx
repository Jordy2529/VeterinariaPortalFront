import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { portalApi } from '../features/portal/portalApi';
import { useAuth } from '../features/auth/authContext';
import { ROUTES } from '../config/routes';
import { apiError } from '../services/apiError';
import { Alert } from '../components/ui/Alert';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Icon } from '../components/ui/Icon';

export function LoginPage() {
  const navigate = useNavigate();
  const { setSession } = useAuth();
  const [step, setStep] = useState<'email' | 'code'>('email');
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const pedirCodigo = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim()) return;
    setBusy(true);
    setError(null);
    try {
      await portalApi.requestOtp(email.trim());
      setStep('code');
    } catch (err) {
      setError(apiError(err, 'No pudimos enviar el código.'));
    } finally {
      setBusy(false);
    }
  };

  const entrar = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!code.trim()) return;
    setBusy(true);
    setError(null);
    try {
      const me = await portalApi.verifyOtp(email.trim(), code.trim());
      setSession(me);
      navigate(ROUTES.home, { replace: true });
    } catch (err) {
      setError(apiError(err, 'Código inválido o expirado.'));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="grid min-h-screen place-items-center bg-canvas p-4">
      <div className="w-full max-w-sm rounded-xl border border-border bg-surface p-8 shadow-2">
        <div className="mb-6 flex flex-col items-center gap-2 text-center">
          <Icon name="pets" className="text-[32px] text-brand-500" />
          <h1 className="text-h2 text-content">Portal del dueño</h1>
          <p className="text-data text-content-muted">Consulta la salud de tus mascotas.</p>
        </div>

        {error && (
          <div className="mb-4">
            <Alert>{error}</Alert>
          </div>
        )}

        {step === 'email' ? (
          <form onSubmit={pedirCodigo} className="flex flex-col gap-4">
            <Input
              label="Correo"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="tucorreo@ejemplo.com"
              required
            />
            <Button type="submit" loading={busy} disabled={!email.trim()}>
              Enviar código
            </Button>
          </form>
        ) : (
          <form onSubmit={entrar} className="flex flex-col gap-4">
            <Alert tone="info">Si el correo está registrado, te enviamos un código de acceso.</Alert>
            <Input
              label="Código de acceso"
              inputMode="numeric"
              autoComplete="one-time-code"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="6 dígitos"
              required
            />
            <Button type="submit" loading={busy} disabled={!code.trim()}>
              Entrar
            </Button>
            <button
              type="button"
              onClick={() => {
                setStep('email');
                setCode('');
                setError(null);
              }}
              className="text-data text-content-muted transition hover:text-content"
            >
              Usar otro correo
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
