import Link from 'next/link';
import Image from 'next/image';

interface HeaderCBProps {
  subtitulo?: string;
  mostrarAccesos?: boolean;
}

export function HeaderCB({
  subtitulo = 'Eventos y Asistencia Bautista',
  mostrarAccesos = true,
}: HeaderCBProps) {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/images/logo-cb.png"
            alt="Colegio Bautista"
            width={120}
            height={56}
            priority
            className="h-11 w-auto object-contain"
          />
          <div>
            <p className="text-sm font-bold tracking-tight text-cb-navy">
              Colegio Bautista
            </p>
            <p className="text-xs text-slate-500">{subtitulo}</p>
          </div>
        </Link>

        {mostrarAccesos && (
          <nav className="flex items-center gap-2 text-xs font-medium sm:gap-4 sm:text-sm">
            <Link
              href="/escaner"
              className="rounded-lg px-3 py-1.5 text-slate-700 transition hover:bg-slate-100"
            >
              Portería QR
            </Link>
            <Link
              href="/privacidad"
              className="rounded-lg px-3 py-1.5 text-slate-700 transition hover:bg-slate-100"
            >
              Privacidad / ARCO
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
