/** Marca del tenant (espejo del BrandingResponse del backend). */
export interface Branding {
  slug: string;
  name: string;
  logo_url: string | null;
  color_primario: string | null;
}
