import { STREAMERS } from '../data/streamers';
import { streamerSlug } from './agrupaciones';

const porSeguidores = (a, b) => (b.total_followers || 0) - (a.total_followers || 0);

// Fecha de Argentina, donde está la audiencia principal.
export function hoyAR(ahora = new Date()) {
  const [dia, mes, anio] = new Intl.DateTimeFormat('en-GB', { timeZone: 'America/Argentina/Buenos_Aires', day: 'numeric', month: 'numeric', year: 'numeric' })
    .format(ahora).split('/').map(Number);
  return { dia, mes, anio };
}

const conCumple = () => STREAMERS.filter((s) => s.is_active !== false && Number(s.birth_day) && Number(s.birth_month));
const ficha = (s) => ({ slug: streamerSlug(s), nombre: s.display_name });

// Lo que se festeja hoy: cumpleaños; si no hay, aniversarios de canal de Twitch; y siempre el próximo cumpleaños.
export function efemerides({ dia, mes, anio } = hoyAR()) {
  const hoy = conCumple().filter((s) => Number(s.birth_day) === dia && Number(s.birth_month) === mes).sort(porSeguidores)
    .map((s) => ({ ...ficha(s), anio: s.birth_year ? Number(s.birth_year) : null }));

  const aniversarios = STREAMERS.filter((s) => {
    if (!s.created_at || s.is_active === false) return false;
    const [y, m, d] = s.created_at.slice(0, 10).split('-').map(Number);
    return m === mes && d === dia && y < anio;
  }).sort(porSeguidores).slice(0, 2).map((s) => ({ ...ficha(s), anios: anio - Number(s.created_at.slice(0, 4)) }));

  const base = Date.UTC(anio, mes - 1, dia);
  const futuros = conCumple().map((s) => {
    let f = Date.UTC(anio, Number(s.birth_month) - 1, Number(s.birth_day));
    if (f <= base) f = Date.UTC(anio + 1, Number(s.birth_month) - 1, Number(s.birth_day));
    return { s, dias: Math.round((f - base) / 86400000) };
  }).sort((a, b) => a.dias - b.dias || porSeguidores(a.s, b.s));
  const proximo = futuros.length ? { ...ficha(futuros[0].s), dias: futuros[0].dias } : null;

  return { hoy, aniversarios, proximo };
}

export function cumplesPorMes() {
  return Array.from({ length: 12 }, (_, i) => conCumple()
    .filter((s) => Number(s.birth_month) === i + 1)
    .sort((a, b) => Number(a.birth_day) - Number(b.birth_day) || porSeguidores(a, b)));
}
