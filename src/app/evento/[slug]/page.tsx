import Link from 'next/link';
import { CalendarDays, ShieldAlert } from 'lucide-react';
import { HeaderCB } from '@/components/HeaderCB';

export const instant = false;

export default async function Inscripcion({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <><HeaderCB mostrarAccesos={false}/><main className="mx-auto max-w-xl px-4 py-12 sm:py-16"><section className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8"><div className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-50 text-cb-navy"><CalendarDays size={21}/></div><h1 className="mt-5 text-2xl font-bold tracking-tight text-slate-900">Inscripción a la actividad</h1><p className="mt-2 text-sm leading-6 text-slate-600">La inscripción en línea todavía no está disponible.</p><div className="mt-5 flex gap-3 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm leading-5 text-amber-900"><ShieldAlert className="mt-0.5 shrink-0" size={18}/><p>Por favor, no envíes nombres, teléfonos ni otros datos personales en esta versión. Los registros no cuentan con almacenamiento institucional seguro.</p></div><p className="mt-4 text-xs text-slate-500">Referencia del enlace: {slug}</p><Link href="/privacidad" className="mt-5 inline-block text-sm font-semibold text-cb-navy underline">Privacidad y protección de datos</Link></section></main></>;
}
