/** Formateo es-EC: moneda USD (Ecuador), fechas cortas. */
export function formatMoney(value: number): string {
  return value.toLocaleString('es-EC', { style: 'currency', currency: 'USD' });
}

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('es-EC', { year: 'numeric', month: 'short', day: 'numeric' });
}

export function formatDateTime(iso: string): string {
  return new Date(iso).toLocaleString('es-EC', { dateStyle: 'short', timeStyle: 'short' });
}
