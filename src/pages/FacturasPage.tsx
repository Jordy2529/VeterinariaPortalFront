import { useCallback, useEffect, useState } from 'react';
import { portalApi } from '../features/portal/portalApi';
import type { PortalFactura } from '../features/portal/types';
import { formatDate, formatMoney } from '../lib/format';
import { apiError } from '../services/apiError';
import { Alert } from '../components/ui/Alert';
import { Badge } from '../components/ui/Badge';
import { Spinner } from '../components/ui/Spinner';

type Tone = 'success' | 'warning' | 'error' | 'neutral';
function sriTone(estado: string): Tone {
  if (estado === 'Autorizado') return 'success';
  if (estado === 'Rechazado' || estado === 'Devuelto') return 'error';
  return 'warning';
}

export function FacturasPage() {
  const [items, setItems] = useState<PortalFactura[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setItems(await portalApi.facturas());
    } catch (err) {
      setError(apiError(err, 'No pudimos cargar tus facturas.'));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  return (
    <div className="flex flex-col gap-5">
      <h1 className="text-h2 text-content">Mis facturas</h1>
      {error && <Alert>{error}</Alert>}
      {loading ? (
        <div className="grid place-items-center py-12">
          <Spinner className="h-8 w-8" />
        </div>
      ) : items.length === 0 ? (
        <p className="rounded-xl border border-border bg-surface p-8 text-center text-data text-content-muted">
          No tienes facturas registradas.
        </p>
      ) : (
        <ul className="flex flex-col gap-3">
          {items.map((f) => (
            <li key={f.id} className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border bg-surface p-4 shadow-1">
              <div>
                <p className="font-medium text-content">{f.numero_comprobante}</p>
                <p className="text-data text-content-muted">{formatDate(f.fecha_emision_utc)}</p>
              </div>
              <div className="flex items-center gap-3">
                <Badge tone={sriTone(f.estado_sri)}>{f.estado_sri}</Badge>
                <span className="font-medium text-content">{formatMoney(f.total)}</span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
