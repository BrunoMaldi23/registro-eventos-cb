import { ActividadEscolar, AsistenteRegistrado } from '@/types/eventos';

export const ACTIVIDAD_INICIAL: ActividadEscolar = {
  id: 'act-1',
  fechaISO: '2026-12-14',
  slug: 'taller-bienestar-convivencia',
  titulo: 'Taller de Bienestar y Convivencia Escolar',
  descripcion: 'Encuentro formativo para padres, madres y apoderados del Colegio Bautista.',
  fechaHora: 'Lunes 14 de diciembre de 2026 · 18:30 hrs',
  lugar: 'Auditorio Central · Presencial',
  cuposMaximos: 48,
  requiereRut: false,
  diasRetencion: 15,
  estado: 'publicada',
  inscripcionesAbiertas: true,
};

export const ASISTENTES_INICIALES: AsistenteRegistrado[] = [
  {
    id: 'ins-1',
    actividadId: 'act-1',
    nombreApoderado: 'Apoderada de prueba 1',
    contacto: 'apoderado1@example.invalid',
    estudianteCurso: 'Estudiante de prueba · 4° Básico B',
    codigoPaseQr: 'CB-DEMO-001',
    estado: 'asistio',
    horaIngreso: '18:24',
    consentimientoAceptado: true,
    consentimientoTs: '2026-12-01T14:10:00-03:00',
  },
  {
    id: 'ins-2',
    actividadId: 'act-1',
    nombreApoderado: 'Apoderado de prueba 2',
    contacto: '+56 9 0000 0000 (demo)',
    estudianteCurso: 'Estudiante de prueba · 1° Medio A',
    codigoPaseQr: 'CB-DEMO-002',
    estado: 'preinscrito',
    consentimientoAceptado: true,
    consentimientoTs: '2026-12-02T09:45:00-03:00',
  },
];
