import { notFound } from 'next/navigation';
import { STREAMERS } from '../../data/streamers';
import { enlacesDeFicha } from '../../lib/agrupaciones';
import { badgesDe } from '../../lib/tendencias';
import { hitoDe } from '../../lib/extras-ficha';
import { categoryToSlug, getCategoriesWithMinStreamers } from '../../lib/categories';
import FichaStreamer from './FichaStreamer';

const JUEGOS_CON_PAGINA = new Set(getCategoriesWithMinStreamers(7).map((c) => c.slug));

function findStreamer(slug) {
  return STREAMERS.find(s =>
    s.display_name.toLowerCase().replace(/\s+/g, '-') === slug.toLowerCase()
  ) || null;
}

const RANK_BY_FOLLOWERS = (() => {
  const s = [...STREAMERS].sort((a,b) => Number(b.total_followers)-Number(a.total_followers));
  const m = {}; s.forEach((x,i) => m[x.id]=i+1); return m;
})();
const RANK_BY_PEAK = (() => {
  const s = [...STREAMERS].sort((a,b) => Number(b.peak_viewers)-Number(a.peak_viewers));
  const m = {}; s.forEach((x,i) => m[x.id]=i+1); return m;
})();
const RANK_BY_HOURS = (() => {
  const s = [...STREAMERS].sort((a,b) => Number(b.total_hours)-Number(a.total_hours));
  const m = {}; s.forEach((x,i) => m[x.id]=i+1); return m;
})();

function getRelated(streamer) {
  return STREAMERS.filter(s => s.id !== streamer.id).map(s => {
    let score = 0;
    if (streamer.community && s.community) {
      const sc = Array.isArray(s.community)?s.community:[s.community];
      const tc = Array.isArray(streamer.community)?streamer.community:[streamer.community];
      if (sc.some(c=>tc.includes(c))) score+=10;
    }
    if (s.country === streamer.country) score+=4;
    if (s.top_category && s.top_category === streamer.top_category) score+=2;
    const r = streamer.total_followers>0?s.total_followers/streamer.total_followers:0;
    if (r>0.4&&r<2.5) score+=1;
    return {s,score};
  }).filter(x=>x.score>0).sort((a,b)=>b.score-a.score).slice(0,6).map(({s})=>({ id:s.id, display_name:s.display_name, twitch:s.twitch, kick:s.kick, country:s.country, total_followers:s.total_followers }));
}

// Opciones incorrectas para la trivia: 12 de otros streamers, distintas en cada ficha.
function deOtros(streamer, campo) {
  const lista = STREAMERS.filter((s) => s.id !== streamer.id && s[campo]?.trim());
  return Array.from({ length: Math.min(12, lista.length) }, (_, i) => lista[(streamer.id * 7 + i * 11) % lista.length][campo]);
}

export default async function Page({ params }) {
  const { slug } = await params;
  const streamer = findStreamer(slug);
  if (!streamer) notFound();
  return (
    <FichaStreamer
      streamer={streamer}
      rangos={{ seguidores: RANK_BY_FOLLOWERS[streamer.id], peak: RANK_BY_PEAK[streamer.id], horas: RANK_BY_HOURS[streamer.id] }}
      related={getRelated(streamer)}
      otros={{ frases: deOtros(streamer, 'catchphrase'), emojis: deOtros(streamer, 'emojis') }}
      juegosConPagina={[streamer.top_category, streamer.second_category].filter(Boolean).map(categoryToSlug).filter((x) => JUEGOS_CON_PAGINA.has(x))}
      enlaces={enlacesDeFicha(streamer)}
      badges={badgesDe(streamer)}
      hito={hitoDe(streamer)}
    />
  );
}
