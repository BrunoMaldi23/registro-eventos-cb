import type { ActividadEscolar } from '@/types/eventos';

const meses = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];

export function fechaEliminacion(actividad: ActividadEscolar): Date | null {
  const partes = actividad.fechaHora.match(/(\d{1,2}) de ([\p{L}]+) de (\d{4})/u);
  if (!partes) return null;
  const mes = meses.indexOf(partes[2].toLocaleLowerCase('es-CL'));
  if (mes < 0) return null;
  const fecha = new Date(Number(partes[3]), mes, Number(partes[1]));
  fecha.setDate(fecha.getDate() + actividad.diasRetencion);
  return fecha;
}

export function formatoFecha(fecha: Date | null): string {
  return fecha ? fecha.toLocaleDateString('es-CL', { day: 'numeric', month: 'long', year: 'numeric' }) : 'según plazo informado';
}
