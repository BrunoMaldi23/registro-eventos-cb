export type EstadoAsistencia = 'preinscrito' | 'asistio';
export type TipoSolicitudArco = 'acceso' | 'rectificacion' | 'eliminacion';

export interface ActividadEscolar {
  id: string;
  slug: string;
  titulo: string;
  descripcion: string;
  fechaHora: string;
  lugar: string;
  cuposMaximos: number;
  requiereRut: boolean;
  diasRetencion: 7 | 15 | 30;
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
