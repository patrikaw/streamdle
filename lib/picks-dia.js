'use client';
import { useEffect, useState } from 'react';
import { STREAMERS } from '../data/streamers';

// El streamer de hoy y el de ayer se piden a /api/picks; los días futuros nunca llegan al navegador.
const fechaLocal = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

let cargado = null;

async function cargar(dia) {
  const r = await fetch(`/api/picks?d=${dia}`);
  if (!r.ok) throw new Error(`picks ${r.status}`);
  const { hoy, ayer } = await r.json();
  cargado = { dia, hoy, ayer };
}

const buscar = (cual, pais, juego) => {
  if (cargado?.dia !== fechaLocal()) return null;
  const id = cargado[cual]?.[juego]?.[pais];
  return STREAMERS.find((s) => s.id === id) ?? null;
};
export const streamerDeHoy = (pais, juego) => buscar('hoy', pais, juego);
export const streamerDeAyer = (pais, juego) => buscar('ayer', pais, juego);

// Devuelve el día ya cargado (null mientras carga): va en las dependencias de los efectos del juego.
export function useDiaPicks(pais) {
  const [dia, setDia] = useState(null);
  useEffect(() => {
    let vivo = true, espera;
    const intentar = (n) => {
      const d = fechaLocal();
      (cargado?.dia === d ? Promise.resolve() : cargar(d))
        .then(() => { if (vivo) setDia(d); })
        .catch(() => { if (vivo) espera = setTimeout(() => intentar(n + 1), Math.min(1000 * 2 ** n, 15000)); });
    };
    intentar(0);
    return () => { vivo = false; clearTimeout(espera); };
  }, [pais]);
  return dia;
}
