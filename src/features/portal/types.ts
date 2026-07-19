/** Tipos del portal del dueño (M16). snake_case, espejo del envelope del backend. */

export interface PortalMascota {
  id: number;
  nombre: string;
  especie: string;
  raza: string | null;
  sexo: string;
}

export interface PortalMe {
  dueno_id: number;
  nombres: string;
  apellidos: string;
  email: string | null;
  telefono: string | null;
  mascotas: PortalMascota[];
}

export interface PortalCarnetItem {
  tipo: string;
  nombre: string;
  fecha_aplicacion_utc: string;
  fecha_proxima_utc: string | null;
}

export interface PortalCarnet {
  paciente_id: number;
  paciente_nombre: string;
  aplicaciones: PortalCarnetItem[];
}

export interface PortalCita {
  id: number;
  paciente_id: number;
  paciente_nombre: string;
  inicio_utc: string;
  tipo: string;
  estado: string;
}

export interface PortalFactura {
  id: number;
  numero_comprobante: string;
  fecha_emision_utc: string;
  total: number;
  estado_sri: string;
}

export interface PortalReceta {
  id: number;
  paciente_id: number;
  paciente_nombre: string;
  fecha_utc: string;
  diagnostico: string | null;
  estado: string;
}
