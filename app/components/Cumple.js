'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';

// Días hasta el próximo cumpleaños (0 = hoy). Se calcula en el navegador porque las páginas son estáticas.
function diasHasta(dia, mes, hoy = new Date()) {
  const h = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate());
  let prox = new Date(h.getFullYear(), mes - 1, dia);
  if (prox < h) prox = new Date(h.getFullYear() + 1, mes - 1, dia);
  return Math.round((prox - h) / 86400000);
}

export function CumpleChip({ dia, mes, anio }) {
  const [txt, setTxt] = useState(null);
  useEffect(() => {
    const d = diasHasta(dia, mes);
    if (d > 7) return;
    const nueva = anio ? new Date().getFullYear() - anio : null;
    setTxt(d === 0 ? `🎂 ¡Hoy cumple${nueva ? ` ${nueva} años` : ' años'}!` : d === 1 ? '🎂 Cumple mañana' : `🎂 Cumple en ${d} días`);
  }, [dia, mes, anio]);
  if (!txt) return null;
  return <span style={{ fontSize: 11, fontWeight: 700, padding: '3px 10px', borderRadius: 'var(--radius-pill)', background: 'color-mix(in srgb, var(--game-edadle) 22%, transparent)', color: '#fff', border: '1px solid color-mix(in srgb, var(--game-edadle) 55%, transparent)' }}>{txt}</span>;
}

export function AniversarioChip({ creado }) {
  const [anios, setAnios] = useState(0);
  useEffect(() => {
    const [y, m, d] = creado.slice(0, 10).split('-').map(Number);
    const h = new Date();
    if (h.getMonth() + 1 === m && h.getDate() === d) setAnios(h.getFullYear() - y);
  }, [creado]);
  if (anios < 1) return null;
  return <span style={{ fontSize: 11, fontWeight: 700, padding: '3px 10px', borderRadius: 'var(--radius-pill)', background: 'color-mix(in srgb, var(--color-twitch) 22%, transparent)', color: '#fff', border: '1px solid color-mix(in srgb, var(--color-twitch) 55%, transparent)' }}>🎉 Hoy hace {anios} {anios === 1 ? 'año' : 'años'} creaba su canal de Twitch</span>;
}

const Nombre = ({ x }) => <Link href={`/${x.slug}`} style={{ color: '#fff', fontWeight: 700 }}>{x.nombre}</Link>;

// Franja de efemérides: cumpleaños de hoy; si no hay, aniversario de canal; si tampoco, el próximo cumpleaños.
export function CumpleHoy() {
  const [d, setD] = useState(null);
  useEffect(() => {
    fetch('/api/cumples').then((r) => r.json()).then(setD).catch(() => {});
  }, []);
  const anio = new Date().getFullYear();
  let texto = null;
  if (d?.hoy?.length) {
    texto = <>🎂 Hoy {d.hoy.length === 1 ? 'cumple' : 'cumplen'} años:{' '}
      {d.hoy.map((x, i) => <span key={x.slug}>{i > 0 && ', '}<Nombre x={x} />{x.anio ? ` (${anio - x.anio})` : ''}</span>)}</>;
  } else if (d?.aniversarios?.length) {
    texto = <>🎉 {d.aniversarios.map((x, i) => <span key={x.slug}>{i > 0 ? ' · ' : ''}Hoy hace {x.anios} {x.anios === 1 ? 'año' : 'años'} <Nombre x={x} /> creaba su canal de Twitch</span>)}</>;
  } else if (d?.proximo) {
    texto = <>🎂 Próximo cumpleaños: <Nombre x={d.proximo} /> {d.proximo.dias === 1 ? '(mañana)' : `(en ${d.proximo.dias} días)`}</>;
  }
  return (
    <div role="status" style={{ maxWidth: 1100, minHeight: 34, margin: '0 auto', padding: '12px 16px 0', textAlign: 'center', fontSize: 13, color: 'var(--color-text-secondary)' }}>
      {texto}{texto && <> · <Link href="/streamers/cumpleanos" style={{ color: 'var(--color-purple-light)' }}>Ver calendario</Link></>}
    </div>
  );
}
