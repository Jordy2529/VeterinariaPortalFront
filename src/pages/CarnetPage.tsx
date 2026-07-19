import { useCallback, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { portalApi } from '../features/portal/portalApi';
import type { PortalCarnet } from '../features/portal/types';
import { formatDate } from '../lib/format';
import { apiError } from '../services/apiError';
import { ROUTES } from '../config/routes';
import { Alert } from '../components/ui/Alert';
import { Badge } from '../components/ui/Badge';
import { Icon } from '../components/ui/Icon';
import { Spinner } from '../components/ui/Spinner';

type Tone = 'success' | 'warning' | 'error' | 'neutral';

function proxima(iso: string | null): { tone: Tone; label: string } {
  if (!iso) return { tone: 'neutral', label: 'Sin próxima' };
  const dias = Math.ceil((new Date(iso).getTime() - Date.now()) / 86_400_000);
  if (dias < 0) return { tone: 'error', label: 'Vencida' };
  if (dias <= 30) return { tone: 'warning', label: `Próxima en ${dias} día${dias === 1 ? '' : 's'}` };
  return { tone: 'success', label: `Próxima: ${formatDate(iso)}` };
}

export function CarnetPage() {
  const { pacienteId } = useParams();
  const [carnet, setCarnet] = useState<PortalCarnet | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    if (!pacienteId) return;
    setLoading(true);
    setError(null);
    try {
      setCarnet(await portalApi.carnet(pacienteId));
    } catch (err) {
      setError(apiError(err, 'No pudimos cargar el carnet.'));
    } finally {
      setLoading(false);
    }
  }, [pacienteId]);

  useEffect(() => {
    void load();
  }, [load]);

  return (
    <div className="flex flex-col gap-5">
      <Link to={ROUTES.home} className="inline-flex items-center gap-1 text-data text-content-muted hover:text-content">
        <Icon name="arrow_back" className="text-[18px]" />
        Mis mascotas
      </Link>

      {error && <Alert>{error}</Alert>}

      {loading ? (
        <div className="grid place-items-center py-12">
          <Spinner className="h-8 w-8" />
        </div>
      ) : !carnet ? null : (
        <>
          <div>
            <h1 className="text-h2 text-content">Carnet de {carnet.paciente_nombre}</h1>
            <p className="mt-1 text-data text-content-muted">Vacunas y desparasitaciones.</p>
          </div>

          {carnet.aplicaciones.length === 0 ? (
            <p className="rounded-xl border border-border bg-surface p-8 text-center text-data text-content-muted">
              Aún no hay aplicaciones registradas.
            </p>
          ) : (
            <ul className="flex flex-col gap-3">
              {carnet.aplicaciones.map((a, i) => {
                const p = proxima(a.fecha_proxima_utc);
                return (
                  <li key={i} className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border bg-surface p-4 shadow-1">
                    <div>
                      <p className="font-medium text-content">{a.nombre}</p>
                      <p className="text-data text-content-muted">
                        {a.tipo} · aplicada {formatDate(a.fecha_aplicacion_utc)}
                      </p>
                    </div>
                    <Badge tone={p.tone}>{p.label}</Badge>
                  </li>
                );
              })}
            </ul>
          )}
        </>
      )}
    </div>
  );
}
