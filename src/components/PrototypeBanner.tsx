import { FlaskConical } from 'lucide-react';

export function PrototypeBanner() {
  return <div className="border-b border-blue-200 bg-blue-50"><div className="mx-auto flex max-w-7xl items-center gap-2 px-4 py-2 text-xs font-medium text-blue-950 sm:px-6"><FlaskConical size={15} className="shrink-0"/><p><strong>Prototipo interactivo:</strong> datos de muestra y cambios solo en esta sesión. No ingreses datos personales reales.</p></div></div>;
}
