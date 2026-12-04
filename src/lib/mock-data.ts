import { ActividadEscolar, AsistenteRegistrado } from '@/types/eventos';

export const ACTIVIDAD_INICIAL: ActividadEscolar = {
  id: 'act-1',
  slug: 'taller-bienestar-convivencia',
  titulo: 'Taller de Bienestar y Convivencia Escolar',
  descripcion: 'Encuentro formativo para padres, madres y apoderados del Colegio Bautista.',
  fechaHora: 'Lunes 14 de diciembre de 2026 · 18:30 hrs',
  lugar: 'Auditorio Central · Presencial',
  cuposMaximos: 48,
  requiereRut: false,
  diasRetencion: 15,
};

export const ASISTENTES_INICIALES: AsistenteRegistrado[] = [
  {
    id: 'ins-1',
    actividadId: 'act-1',
    nombreApoderado: 'Carolina Andrea Morales Soto',
    contacto: 'carolina.morales@correo.cl',
    estudianteCurso: 'Matías Escobar · 4° Básico B',
    codigoPaseQr: 'CB-2026-001-MORALES',
    estado: 'asistio',
    horaIngreso: '18:24',
    consentimientoAceptado: true,
    consentimientoTs: '2026-12-01T14:10:00-03:00',
  },
  {
    id: 'ins-2',
    actividadId: 'act-1',
    nombreApoderado: 'Rodrigo Fuentes Valdés',
    contacto: '+56 9 8112 3344',
    estudianteCurso: 'Sofía Fuentes · 1° Medio A',
    codigoPaseQr: 'CB-2026-002-FUENTES',
    estado: 'preinscrito',
    consentimientoAceptado: true,
    consentimientoTs: '2026-12-02T09:45:00-03:00',
  },
];
