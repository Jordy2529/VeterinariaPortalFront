/**
 * Genera la rampa de marca 50–900 (en canales "r g b") a partir de un hex del tenant,
 * mezclando con blanco (tonos claros) o negro (oscuros). Así el branding por tenant es dato:
 * el cliente aporta un color y se re-tematizan las utilidades `brand-*` en runtime.
 */
const STOPS: Record<number, number> = {
  50: 0.92, 100: 0.82, 200: 0.64, 300: 0.42, 400: 0.2,
  500: 0, 600: -0.14, 700: -0.28, 800: -0.42, 900: -0.54,
};

function hexToRgb(hex: string): [number, number, number] | null {
  const match = /^#?([0-9a-f]{6})$/i.exec(hex.trim());
  if (!match) return null;
  const value = parseInt(match[1], 16);
  return [(value >> 16) & 255, (value >> 8) & 255, value & 255];
}

function mix(channel: number, factor: number): number {
  return factor >= 0
    ? Math.round(channel + (255 - channel) * factor)
    : Math.round(channel * (1 + factor));
}

export function brandRampChannels(hex: string): Record<number, string> | null {
  const rgb = hexToRgb(hex);
  if (!rgb) return null;

  const ramp: Record<number, string> = {};
  for (const [stop, factor] of Object.entries(STOPS)) {
    const [r, g, b] = rgb.map((channel) => mix(channel, factor));
    ramp[Number(stop)] = `${r} ${g} ${b}`;
  }
  return ramp;
}
