import { Link } from 'react-router-dom';
import { useAuth } from '../features/auth/authContext';
import { paths } from '../config/routes';
import { Icon } from '../components/ui/Icon';

export function HomePage() {
  const { me } = useAuth();
  if (!me) return null;

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-h2 text-content">Hola, {me.nombres}</h1>
        <p className="mt-1 text-data text-content-muted">Estas son tus mascotas.</p>
      </div>

      {me.mascotas.length === 0 ? (
        <p className="rounded-xl border border-border bg-surface p-8 text-center text-data text-content-muted">
          Aún no hay mascotas registradas a tu nombre.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {me.mascotas.map((m) => (
            <Link
              key={m.id}
              to={paths.carnet(m.id)}
              className="flex items-center gap-3 rounded-xl border border-border bg-surface p-4 shadow-1 transition hover:shadow-2"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-600">
                <Icon name="pets" />
              </span>
              <div className="min-w-0">
                <p className="font-medium text-content">{m.nombre}</p>
                <p className="truncate text-data text-content-muted">
                  {m.especie}
                  {m.raza ? ` · ${m.raza}` : ''} · {m.sexo}
                </p>
              </div>
              <Icon name="chevron_right" className="ml-auto text-content-subtle" />
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
