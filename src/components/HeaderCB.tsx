import Link from 'next/link';
import Image from 'next/image';
import { ShieldCheck } from 'lucide-react';

interface HeaderCBProps {
  mostrarAccesos?: boolean;
}

export function HeaderCB({
  mostrarAccesos = true,
}: HeaderCBProps) {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/images/logo-cb.png"
            alt="Colegio Bautista"
            width={120}
            height={56}
            priority
            className="h-10 w-auto object-contain"
          />
          <div>
            <p className="text-sm font-bold tracking-tight text-cb-navy">
              Colegio Bautista
            </p>
            <p className="text-xs text-slate-500">Eventos y Asistencia Bautista</p>
          </div>
        </Link>

        {mostrarAccesos && (
          <nav className="flex items-center gap-1 text-sm font-medium sm:gap-3">
            <Link
              href="/"
              className="rounded-lg px-3 py-2 text-slate-700 transition hover:bg-slate-100"
            >
              Actividades
            </Link>
            <Link
              href="/escaner"
              className="rounded-lg px-3 py-2 text-slate-700 transition hover:bg-slate-100"
            >
              Portería QR
            </Link>
          </nav>
        )}
        <Link href="/privacidad" aria-label="Privacidad" className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-cb-navy"><ShieldCheck size={19}/></Link>
      </div>
    </header>
  );
}
