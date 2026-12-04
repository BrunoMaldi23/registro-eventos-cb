import type { EstadoActividad } from '@/types/eventos';

const texto: Record<EstadoActividad, string> = { borrador: 'Borrador', publicada: 'Publicada', finalizada: 'Finalizada', archivada: 'Archivada', cancelada: 'Cancelada' };
const estilos: Record<EstadoActividad, string> = { borrador: 'bg-slate-100 text-slate-700', publicada: 'bg-emerald-50 text-emerald-800', finalizada: 'bg-blue-50 text-blue-800', archivada: 'bg-violet-50 text-violet-800', cancelada: 'bg-red-50 text-red-800' };

export function EstadoActividadBadge({ estado }: { estado: EstadoActividad }) {
  return <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ${estilos[estado]}`}>{texto[estado]}</span>;
}
