'use client';

import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { ACTIVIDAD_INICIAL, ASISTENTES_INICIALES } from '@/lib/mock-data';
import type { ActividadEscolar, AsistenteRegistrado, EstadoActividad, SolicitudArco } from '@/types/eventos';

interface EstadoEventos { actividades: ActividadEscolar[]; asistentes: AsistenteRegistrado[]; solicitudes: SolicitudArco[]; actividadActiva: string; listo: boolean }
interface Contexto extends EstadoEventos {
  seleccionarActividad: (id: string) => void;
  crearActividad: (actividad: ActividadEscolar) => void;
  duplicarActividad: (id: string) => void;
  actualizarActividad: (actividad: ActividadEscolar) => void;
  cambiarEstadoActividad: (id: string, estado: EstadoActividad) => void;
  inscribir: (asistente: AsistenteRegistrado) => void;
  registrarAsistencia: (codigo: string) => AsistenteRegistrado | null;
  anonimizar: (actividadId: string) => void;
  solicitarArco: (solicitud: SolicitudArco) => void;
}
const inicial: EstadoEventos = { actividades: [ACTIVIDAD_INICIAL], asistentes: ASISTENTES_INICIALES, solicitudes: [], actividadActiva: ACTIVIDAD_INICIAL.id, listo: true };
const Eventos = createContext<Contexto | null>(null);

export function EventosProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<EstadoEventos>(inicial);
  const seleccionarActividad = useCallback((id: string) => setState(s => ({ ...s, actividadActiva: id })), []);
  const crearActividad = useCallback((actividad: ActividadEscolar) => setState(s => ({ ...s, actividades: [actividad, ...s.actividades], actividadActiva: actividad.id })), []);
  const duplicarActividad = useCallback((id: string) => setState(s => {
    const original = s.actividades.find(a => a.id === id);
    if (!original) return s;
    const copia: ActividadEscolar = { ...original, id: crypto.randomUUID(), slug: `${original.slug}-copia-${Date.now().toString().slice(-4)}`, titulo: `${original.titulo} (copia)`, estado: 'borrador', inscripcionesAbiertas: false };
    return { ...s, actividades: [copia, ...s.actividades], actividadActiva: copia.id };
  }), []);
  const actualizarActividad = useCallback((actividad: ActividadEscolar) => setState(s => ({ ...s, actividades: s.actividades.map(a => a.id === actividad.id ? actividad : a) })), []);
  const cambiarEstadoActividad = useCallback((id: string, estado: EstadoActividad) => {
    setState(s => {
      const current = s.actividades.find(a => a.id === id);
      if (!current) return s;
      const transiciones: Record<EstadoActividad, EstadoActividad[]> = { borrador: ['publicada', 'cancelada'], publicada: ['finalizada', 'cancelada'], finalizada: ['archivada'], archivada: [], cancelada: [] };
      if (!transiciones[current.estado].includes(estado)) return s;
      return { ...s, actividades: s.actividades.map(a => a.id === id ? { ...a, estado, inscripcionesAbiertas: estado === 'publicada' } : a) };
    });
  }, []);
  const inscribir = useCallback((asistente: AsistenteRegistrado) => setState(s => ({ ...s, asistentes: [asistente, ...s.asistentes] })), []);
  const registrarAsistencia = useCallback((codigo: string) => {
    let encontrado: AsistenteRegistrado | null = null;
    setState(s => { const next = s.asistentes.map(a => { if (a.codigoPaseQr !== codigo) return a; encontrado = a.estado === 'asistio' ? a : { ...a, estado: 'asistio' as const, horaIngreso: new Date().toLocaleTimeString('es-CL', { hour: '2-digit', minute: '2-digit' }) }; return encontrado; }); return { ...s, asistentes: next }; });
    return encontrado;
  }, []);
  const anonimizar = useCallback((actividadId: string) => setState(s => ({ ...s, asistentes: s.asistentes.filter(a => a.actividadId !== actividadId) })), []);
  const solicitarArco = useCallback((solicitud: SolicitudArco) => setState(s => ({ ...s, solicitudes: [solicitud, ...s.solicitudes] })), []);
  const value = useMemo(() => ({ ...state, seleccionarActividad, crearActividad, duplicarActividad, actualizarActividad, cambiarEstadoActividad, inscribir, registrarAsistencia, anonimizar, solicitarArco }), [state, seleccionarActividad, crearActividad, duplicarActividad, actualizarActividad, cambiarEstadoActividad, inscribir, registrarAsistencia, anonimizar, solicitarArco]);
  return <Eventos.Provider value={value}>{children}</Eventos.Provider>;
}
export function useEventos() { const value = useContext(Eventos); if (!value) throw new Error('useEventos requiere EventosProvider'); return value; }
