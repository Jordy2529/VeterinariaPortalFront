import { useCallback, useEffect, useState } from 'react';
import { portalApi } from '../features/portal/portalApi';
import type { PortalReceta } from '../features/portal/types';
import { formatDate } from '../lib/format';
import { apiError } from '../services/apiError';
import { Alert } from '../components/ui/Alert';
import { Badge } from '../components/ui/Badge';
import { Spinner } from '../components/ui/Spinner';

export function RecetasPage() {
  const [items, setItems] = useState<PortalReceta[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setItems(await portalApi.recetas());
    } catch (err) {
      setError(apiError(err, 'No pudimos cargar tus recetas.'));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  return (
    <div className="flex flex-col gap-5">
      <h1 className="text-h2 text-content">Mis recetas</h1>
      {error && <Alert>{error}</Alert>}
      {loading ? (
        <div className="grid place-items-center py-12">
          <Spinner className="h-8 w-8" />
        </div>
      ) : items.length === 0 ? (
        <p className="rounded-xl border border-border bg-surface p-8 text-center text-data text-content-muted">
          No tienes recetas registradas.
        </p>
      ) : (
        <ul className="flex flex-col gap-3">
          {items.map((r) => (
            <li key={r.id} className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border bg-surface p-4 shadow-1">
              <div>
                <p className="font-medium text-content">{r.paciente_nombre}</p>
                <p className="text-data text-content-muted">
                  {formatDate(r.fecha_utc)}
                  {r.diagnostico ? ` · ${r.diagnostico}` : ''}
                </p>
              </div>
              <Badge tone={r.estado === 'Emitida' ? 'success' : 'neutral'}>{r.estado}</Badge>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
