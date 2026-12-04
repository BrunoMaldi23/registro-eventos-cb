'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { ACTIVIDAD_INICIAL, ASISTENTES_INICIALES } from '@/lib/mock-data';
import type { ActividadEscolar, AsistenteRegistrado, SolicitudArco } from '@/types/eventos';

interface EstadoEventos { actividades: ActividadEscolar[]; asistentes: AsistenteRegistrado[]; solicitudes: SolicitudArco[]; actividadActiva: string; listo: boolean }
interface Contexto extends EstadoEventos {
  seleccionarActividad: (id: string) => void;
  crearActividad: (actividad: ActividadEscolar) => void;
  inscribir: (asistente: AsistenteRegistrado) => void;
  registrarAsistencia: (codigo: string) => AsistenteRegistrado | null;
  anonimizar: (actividadId: string) => void;
  solicitarArco: (solicitud: SolicitudArco) => void;
}
const inicial: EstadoEventos = { actividades: [ACTIVIDAD_INICIAL], asistentes: ASISTENTES_INICIALES, solicitudes: [], actividadActiva: ACTIVIDAD_INICIAL.id, listo: false };
const Eventos = createContext<Contexto | null>(null);

export function EventosProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<EstadoEventos>(inicial);
  useEffect(() => {
    try {
      const raw = localStorage.getItem('cb-eventos-v1');
      if (raw) setState({ ...inicial, ...JSON.parse(raw), listo: true });
      else setState({ ...inicial, listo: true });
    } catch { setState({ ...inicial, listo: true }); }
  }, []);
  useEffect(() => { if (state.listo) { const { listo: _ready, ...data } = state; localStorage.setItem('cb-eventos-v1', JSON.stringify(data)); } }, [state]);
  const seleccionarActividad = useCallback((id: string) => setState(s => ({ ...s, actividadActiva: id })), []);
  const crearActividad = useCallback((actividad: ActividadEscolar) => setState(s => ({ ...s, actividades: [actividad, ...s.actividades], actividadActiva: actividad.id })), []);
  const inscribir = useCallback((asistente: AsistenteRegistrado) => setState(s => ({ ...s, asistentes: [asistente, ...s.asistentes] })), []);
  const registrarAsistencia = useCallback((codigo: string) => {
    let encontrado: AsistenteRegistrado | null = null;
    setState(s => { const next = s.asistentes.map(a => { if (a.codigoPaseQr !== codigo) return a; encontrado = a.estado === 'asistio' ? a : { ...a, estado: 'asistio' as const, horaIngreso: new Date().toLocaleTimeString('es-CL', { hour: '2-digit', minute: '2-digit' }) }; return encontrado; }); return { ...s, asistentes: next }; });
    return encontrado;
  }, []);
  const anonimizar = useCallback((actividadId: string) => setState(s => ({ ...s, asistentes: s.asistentes.filter(a => a.actividadId !== actividadId) })), []);
  const solicitarArco = useCallback((solicitud: SolicitudArco) => setState(s => ({ ...s, solicitudes: [solicitud, ...s.solicitudes] })), []);
  const value = useMemo(() => ({ ...state, seleccionarActividad, crearActividad, inscribir, registrarAsistencia, anonimizar, solicitarArco }), [state, seleccionarActividad, crearActividad, inscribir, registrarAsistencia, anonimizar, solicitarArco]);
  return <Eventos.Provider value={value}>{children}</Eventos.Provider>;
}
export function useEventos() { const value = useContext(Eventos); if (!value) throw new Error('useEventos requiere EventosProvider'); return value; }
