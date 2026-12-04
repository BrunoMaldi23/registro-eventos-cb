import InscripcionClient from './InscripcionClient';

export const instant = false;

export default function Page({ params }: { params: Promise<{ slug: string }> }) {
  return <InscripcionClient params={params} />;
}
