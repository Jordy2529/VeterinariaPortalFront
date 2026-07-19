import { useCallback, useEffect, useState } from 'react';
import { portalApi } from '../features/portal/portalApi';
import type { PortalCita } from '../features/portal/types';
import { formatDateTime } from '../lib/format';
import { apiError } from '../services/apiError';
import { Alert } from '../components/ui/Alert';
import { Badge } from '../components/ui/Badge';
import { Spinner } from '../components/ui/Spinner';

type Tone = 'success' | 'warning' | 'error' | 'neutral' | 'info';
function citaTone(estado: string): Tone {
  if (estado === 'Atendida') return 'success';
  if (estado === 'Confirmada') return 'info';
  if (estado === 'Agendada') return 'warning';
  return 'neutral';
}

export function CitasPage() {
  const [items, setItems] = useState<PortalCita[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setItems(await portalApi.citas());
    } catch (err) {
      setError(apiError(err, 'No pudimos cargar tus citas.'));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  return (
    <div className="flex flex-col gap-5">
      <h1 className="text-h2 text-content">Mis citas</h1>
      {error && <Alert>{error}</Alert>}
      {loading ? (
        <div className="grid place-items-center py-12">
          <Spinner className="h-8 w-8" />
        </div>
      ) : items.length === 0 ? (
        <p className="rounded-xl border border-border bg-surface p-8 text-center text-data text-content-muted">
          No tienes citas registradas.
        </p>
      ) : (
        <ul className="flex flex-col gap-3">
          {items.map((c) => (
            <li key={c.id} className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border bg-surface p-4 shadow-1">
              <div>
                <p className="font-medium text-content">{c.paciente_nombre}</p>
                <p className="text-data text-content-muted">
                  {c.tipo} · {formatDateTime(c.inicio_utc)}
                </p>
              </div>
              <Badge tone={citaTone(c.estado)}>{c.estado}</Badge>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
