import Link from 'next/link';
import { LockKeyhole, ShieldAlert } from 'lucide-react';
import { HeaderCB } from '@/components/HeaderCB';

export function AccesoPendiente({ modulo }: { modulo: string }) {
  return <><HeaderCB/><main className="mx-auto flex min-h-[calc(100vh-72px)] max-w-3xl items-center px-4 py-12"><section className="w-full rounded-xl border border-slate-200 bg-white p-6 sm:p-9"><div className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-50 text-cb-navy"><LockKeyhole size={21}/></div><h1 className="mt-5 text-2xl font-bold tracking-tight text-slate-900">{modulo}</h1><p className="mt-2 text-sm leading-6 text-slate-600">Este módulo aún no está habilitado para uso institucional. Antes de abrirlo se necesita configurar almacenamiento en servidor, autenticación y permisos para proteger la información de las familias.</p><div className="mt-5 flex gap-3 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm leading-5 text-amber-900"><ShieldAlert className="mt-0.5 shrink-0" size={18}/><p>No ingreses datos personales. Esta versión no guarda registros de forma segura ni puede tramitar operaciones reales.</p></div><Link href="/privacidad" className="mt-6 inline-flex rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50">Ver información de privacidad</Link></section></main></>;
}
