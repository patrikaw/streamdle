import { STREAMERS } from '../../../data/streamers';
import { getCategoriesWithMinStreamers } from '../../../lib/categories';
import { fmtNum } from '../../../lib/formato';
import { plural } from '../../../lib/plural';
import { norm } from '../../../lib/norm';

export const dynamic = 'force-static';

const fmt = (n) => fmtNum(n, '');

const FLAG = {
  ES:'🇪🇸', AR:'🇦🇷', MX:'🇲🇽', PE:'🇵🇪', CO:'🇨🇴', CL:'🇨🇱',
  SV:'🇸🇻', PR:'🇵🇷', VE:'🇻🇪', UY:'🇺🇾', GT:'🇬🇹', DO:'🇩🇴',
  CU:'🇨🇺', FR:'🇫🇷', NO:'🇳🇴',
};

const INDICE = (() => {
  const streamers = STREAMERS.map(s => ({
    type: 'streamer',
    label: s.display_name,
    sub: `${FLAG[s.country] ?? '🌍'} · ${fmt(s.total_followers)}`,
    href: `/${s.display_name.toLowerCase().replace(/\s+/g, '-')}`,
    tokens: norm([s.display_name, s.name, ...(Array.isArray(s.aliases) ? s.aliases : [])].join(' ')),
  }));
  const games = getCategoriesWithMinStreamers(7).map(c => ({
    type: 'game',
    label: c.name,
    sub: plural(c.totalCount, 'streamer'),
    href: `/juegos/${c.slug}`,
    tokens: norm(c.name),
  }));
  const events = [
    { type: 'event', label: 'La Velada del Año VII', sub: 'Ibai Llanos · 2027 · Netflix', href: '/eventos/la-velada-del-ano-7', tokens: norm('la velada del año 7 vii ibai llanos boxeo netflix 2027 combates fecha') },
    { type: 'event', label: 'La Velada del Año VI', sub: 'Ibai Llanos · 25 jul 2026', href: '/eventos/la-velada-del-ano-6', tokens: norm('la velada del año 6 vi ibai llanos boxeo combates peleas') },
  ];
  const communities = [
    { type: 'community', label: 'Top Globales', sub: 'Comunidades · Streamers', href: '/comunidades/top-globales', tokens: norm('top globales comunidades streamers') },
  ];
  return [...streamers, ...games, ...events, ...communities];
})();

// Lista liviana para el buscador del encabezado: se pide recién cuando alguien lo usa.
export function GET() {
  return Response.json(INDICE);
}
