export type EstadoAsistencia = 'preinscrito' | 'asistio';
export type EstadoActividad = 'borrador' | 'publicada' | 'finalizada' | 'archivada' | 'cancelada';
export type TipoSolicitudArco = 'acceso' | 'rectificacion' | 'eliminacion' | 'oposicion' | 'portabilidad' | 'bloqueo';

export interface ActividadEscolar {
  id: string;
  fechaISO: string;
  slug: string;
  titulo: string;
  descripcion: string;
  fechaHora: string;
  lugar: string;
  cuposMaximos: number;
  requiereRut: boolean;
  diasRetencion: 7 | 15 | 30;
  estado: EstadoActividad;
  inscripcionesAbiertas: boolean;
}

export interface AsistenteRegistrado {
  id: string;
  actividadId: string;
  nombreApoderado: string;
  contacto: string;
  estudianteCurso: string;
  rut?: string;
  codigoPaseQr: string;
  estado: EstadoAsistencia;
  horaIngreso?: string;
  consentimientoAceptado: boolean;
  consentimientoTs: string;
}

export interface SolicitudArco {
  id: string;
  contacto: string;
  tipo: TipoSolicitudArco;
  detalle: string;
  creadaEn: string;
}
