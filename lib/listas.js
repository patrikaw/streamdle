import { STREAMERS } from '../data/streamers';
import { streamerSlug } from './agrupaciones';
import { fmtNum } from './formato';

export const PAIS = { ES: 'España', AR: 'Argentina', MX: 'México', CO: 'Colombia', PE: 'Perú', CL: 'Chile', VE: 'Venezuela', UY: 'Uruguay', SV: 'El Salvador', GT: 'Guatemala', PR: 'Puerto Rico', DO: 'República Dominicana', CU: 'Cuba', NO: 'Noruega' };

const n = (v) => Number(v) || 0;
const edad = (s, hoy = new Date()) => {
  const m = hoy.getUTCMonth() + 1, d = hoy.getUTCDate();
  return hoy.getUTCFullYear() - s.birth_year - (m < s.birth_month || (m === s.birth_month && d < s.birth_day) ? 1 : 0);
};
const nacio = (s) => n(s.birth_year) * 10000 + n(s.birth_month) * 100 + n(s.birth_day);
const nombres = (l, k = 3) => l.slice(0, k).map((s) => s.display_name).join(', ');

export const LISTAS = {
  mujeres: {
    emoji: '👑', chip: 'Mujeres',
    titulo: 'Streamers mujeres en español',
    title: 'Streamers Mujeres en Español — Ranking Twitch y Kick',
    filas: () => STREAMERS.filter((s) => s.genero === 'F').sort((a, b) => n(b.total_followers) - n(a.total_followers)),
    dato: (s) => `${fmtNum(s.total_followers, '—')} seguidores`,
    intro: (l) => `Ranking de ${l.length} streamers mujeres de habla hispana, ordenadas por seguidores sumando Twitch y Kick. Las primeras son ${nombres(l)}.`,
    faq: (l) => {
      const kick = l.filter((s) => s.kick).sort((a, b) => n(b.kick_followers) - n(a.kick_followers));
      return [
        ['¿Quién es la streamer mujer con más seguidores en español?', `${l[0].display_name}, con ${fmtNum(l[0].total_followers)} seguidores entre Twitch y Kick. La siguen ${l[1].display_name} (${fmtNum(l[1].total_followers)}) y ${l[2].display_name} (${fmtNum(l[2].total_followers)}).`],
        ['¿Cuáles son las streamers mujeres más seguidas de Kick?', `En esta lista, ${kick.slice(0, 3).map((s) => `${s.display_name} (${fmtNum(s.kick_followers)})`).join(', ')}.`],
      ];
    },
  },
  kick: {
    emoji: '🟢', chip: 'Kick',
    titulo: 'Streamers de Kick en español',
    title: 'Streamers de Kick en Español — Ranking por Seguidores',
    filas: () => STREAMERS.filter((s) => s.kick && n(s.kick_followers) > 0).sort((a, b) => n(b.kick_followers) - n(a.kick_followers)),
    dato: (s) => `${fmtNum(s.kick_followers, '—')} en Kick`,
    intro: (l) => `Los ${l.length} streamers hispanos de Streamdle con canal de Kick, ordenados solo por sus seguidores en esa plataforma. Encabezan ${nombres(l)}.`,
    faq: (l) => {
      const solo = l.filter((s) => !s.twitch);
      return [
        ['¿Quién es el streamer hispano con más seguidores en Kick?', `${l[0].display_name}, con ${fmtNum(l[0].kick_followers)} seguidores en Kick. Después vienen ${l[1].display_name} (${fmtNum(l[1].kick_followers)}) y ${l[2].display_name} (${fmtNum(l[2].kick_followers)}).`],
        ['¿Qué streamers están en Kick y no en Twitch?', `En esta lista, ${solo.map((s) => s.display_name).join(', ')} figuran solo con canal de Kick.`],
      ];
    },
  },
  'mas-vistos': {
    emoji: '📈', chip: 'Récord de espectadores',
    titulo: 'Streamers con más espectadores',
    title: 'Streamers con Más Espectadores — Récords en Español',
    filas: () => STREAMERS.filter((s) => n(s.peak_viewers) > 0).sort((a, b) => n(b.peak_viewers) - n(a.peak_viewers)).slice(0, 50),
    dato: (s) => `${fmtNum(s.peak_viewers, '—')} de pico`,
    intro: (l) => `Los 50 canales hispanos con el récord de espectadores simultáneos más alto entre los que seguimos. Los primeros son ${nombres(l)}.`,
    faq: (l) => [
      ['¿Qué streamer en español tiene el récord de espectadores?', `${l[0].display_name}, con un pico de ${n(l[0].peak_viewers).toLocaleString('es-AR')} espectadores simultáneos. Segundo está ${l[1].display_name}, con ${n(l[1].peak_viewers).toLocaleString('es-AR')}.`],
      ['¿Qué es el pico de espectadores?', 'Es la mayor cantidad de personas conectadas al mismo tiempo en un directo. No es lo mismo que el promedio ni que las horas vistas: un evento puntual puede disparar el pico.'],
    ],
  },
  'mas-jovenes': {
    emoji: '🐣', chip: 'Más jóvenes',
    titulo: 'Los streamers más jóvenes en español',
    title: 'Los Streamers Más Jóvenes en Español — Edades',
    filas: () => STREAMERS.filter((s) => s.birth_year && s.birth_month && s.birth_day).sort((a, b) => nacio(b) - nacio(a)).slice(0, 50),
    dato: (s) => `${edad(s)} años · ${s.birth_date}`,
    intro: (l) => `Los 50 streamers hispanos más jóvenes entre los que tienen fecha de nacimiento cargada en Streamdle, del menor al mayor. Los tres primeros son ${nombres(l)}.`,
    faq: (l) => [
      ['¿Quién es el streamer más joven en español?', `De los que seguimos, ${l[0].display_name}, que tiene ${edad(l[0])} años y nació el ${l[0].birth_date}.`],
      ['¿Qué streamers le siguen?', `${l[1].display_name} (${edad(l[1])} años), ${l[2].display_name} (${edad(l[2])}) y ${l[3].display_name} (${edad(l[3])}).`],
    ],
  },
};

export const LISTAS_NAV = [
  ...Object.entries(LISTAS).map(([slug, l]) => ({ href: `/streamers/${slug}`, label: `${l.emoji} ${l.chip}` })),
  { href: '/streamers/cumpleanos', label: '🎂 Cumpleaños' },
];

export function listaDe(slug) {
  const l = LISTAS[slug];
  const filas = l.filas();
  const paises = Object.entries(filas.reduce((a, s) => ({ ...a, [s.country]: (a[s.country] || 0) + 1 }), {}))
    .sort((a, b) => b[1] - a[1]).slice(0, 5).map(([c, k]) => `${PAIS[c] || c} (${k})`);
  return { ...l, slug, filas: filas.map((s) => ({ ...s, _slug: streamerSlug(s), detalle: l.dato(s) })), texto: `${l.intro(filas)} Por país: ${paises.join(', ')}.`, preguntas: l.faq(filas) };
}
