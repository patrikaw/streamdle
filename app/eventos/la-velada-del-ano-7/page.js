import Link from 'next/link';
import { Shell, jsonLd } from '../../components/AgrupacionUI';

const SITE = 'https://streamdle.net';
const url = `${SITE}/eventos/la-velada-del-ano-7`;
const ACTUALIZADO = '24 de diciembre de 2026';

export const metadata = {
  title: 'La Velada del Año 7: fecha, dónde verla y combates | Streamdle',
  description: 'Qué se sabe de La Velada del Año VII de Ibai: será en 2027 y se verá en Netflix. Fecha, sede, combates y entradas: qué está confirmado y qué falta anunciar.',
  alternates: { canonical: url },
  openGraph: {
    title: 'La Velada del Año 7: fecha, dónde verla y combates',
    description: 'Será en 2027 y en Netflix. Qué está confirmado y qué falta anunciar.',
    url, siteName: 'Streamdle', locale: 'es_ES', type: 'article',
    images: [{ url: `${SITE}/og-image.jpg`, width: 1200, height: 630 }],
  },
};

const ESTADO = [
  ['📅', 'Año', '2027', true],
  ['📺', 'Dónde verla', 'Netflix, en directo y en exclusiva', true],
  ['🎤', 'Organiza', 'Ibai Llanos', true],
  ['🗓️', 'Fecha exacta', 'Sin anunciar', false],
  ['📍', 'Sede', 'Sin anunciar', false],
  ['🥊', 'Combates', 'Sin anunciar', false],
  ['🎟️', 'Entradas', 'Sin fecha de venta ni precios', false],
];

const EDICIONES = [
  ['VI', '25 de julio de 2026', 'Estadio de La Cartuja, Sevilla'],
  ['V', '26 de julio de 2025', 'Estadio de La Cartuja, Sevilla'],
  ['IV', '13 de julio de 2024', 'Santiago Bernabéu, Madrid'],
  ['III', '1 de julio de 2023', 'Estadio Metropolitano, Madrid'],
  ['II', '25 de junio de 2022', 'Pavelló Olímpic, Badalona'],
  ['I', '26 de mayo de 2021', 'Sala Apolo, Barcelona'],
];

const FAQ = [
  ['¿Cuándo es La Velada del Año 7?', 'Será en 2027, pero todavía no hay fecha exacta. Las tres últimas ediciones fueron en julio, aunque eso no confirma nada para la próxima.'],
  ['¿Dónde se podrá ver La Velada del Año 7?', 'En Netflix, en directo y en exclusiva. El acuerdo, anunciado en octubre de 2026, cubre las ediciones de 2027, 2028 y 2029.'],
  ['¿Se verá La Velada del Año 7 en Twitch?', 'Según lo anunciado, no: la emisión será exclusiva de Netflix. La edición de 2026 se vio en Twitch, YouTube y TikTok.'],
  ['¿Qué combates tiene La Velada del Año 7?', 'Ninguno está confirmado de forma oficial. Los nombres que circulan por ahora son rumores.'],
  ['¿Dónde será La Velada del Año 7?', 'La sede no se anunció. Las dos últimas ediciones fueron en el Estadio de La Cartuja, en Sevilla.'],
];

export default function Page() {
  const crumbs = [{ label: 'Inicio', href: '/' }, { label: 'Explorar', href: '/explorar' }, { label: 'La Velada del Año VII' }];
  const caja = { background: 'var(--bg-card)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', padding: '12px 16px' };
  const gris = { color: 'var(--color-text-secondary)' };
  const h2 = { fontSize: 20, fontWeight: 800, margin: '32px 0 12px' };
  const link = { color: 'var(--color-purple-light)', fontWeight: 700 };
  return (
    <Shell crumbs={crumbs} seccion="explorar">
      {jsonLd({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: crumbs.map((x, i) => ({ '@type': 'ListItem', position: i + 1, name: x.label, item: x.href ? `${SITE}${x.href}` : url })) })}
      {jsonLd({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) })}
      <h1 style={{ fontSize: 'clamp(24px, 5vw, 38px)', fontWeight: 800, margin: '20px 0 10px' }}>🥊 La Velada del Año 7: fecha, dónde verla y combates</h1>
      <p style={{ ...gris, fontSize: 15, lineHeight: 1.6, maxWidth: 780 }}>
        La séptima edición del evento de boxeo de <Link href="/ibai" style={link}>Ibai</Link> será en <strong style={{ color: '#fff' }}>2027</strong> y se verá en <strong style={{ color: '#fff' }}>Netflix</strong>, en directo y en exclusiva. Todavía no hay fecha exacta, sede ni combates oficiales. Acá separamos lo confirmado de lo que falta.
      </p>
      <p style={{ ...gris, fontSize: 12, marginTop: 6 }}>Actualizado el {ACTUALIZADO}.</p>

      <h2 style={h2}>Qué está confirmado</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 10 }}>
        {ESTADO.map(([icono, nombre, valor, ok]) => (
          <div key={nombre} style={caja}>
            <div style={{ ...gris, fontSize: 12 }}>{icono} {nombre}</div>
            <div style={{ fontSize: 15, fontWeight: 800, marginTop: 3, color: ok ? '#fff' : 'var(--color-text-secondary)' }}>{valor}</div>
          </div>
        ))}
      </div>

      <h2 style={h2}>Por qué pasa a Netflix</h2>
      <p style={{ ...gris, fontSize: 14, lineHeight: 1.7, maxWidth: 780 }}>
        En octubre de 2026 se anunció que Netflix emitirá las ediciones de 2027, 2028 y 2029. Ibai no vendió la Velada: el acuerdo es por la emisión y él la sigue organizando. &ldquo;Llevarla a Netflix durante los próximos tres años nos permite hacerla todavía más grande&rdquo;, dijo, según{' '}
        <a href="https://www.dazn.com/es-ES/news/boxeo/ibai-llanos-anuncia-un-cambio-historico-para-la-velada-del-ano/pcpq7lijcxe01qbsmg8v84k7t" target="_blank" rel="noopener noreferrer" style={link}>DAZN</a>.
      </p>

      <h2 style={h2}>Todas las ediciones</h2>
      <div style={{ display: 'grid', gap: 8, maxWidth: 780 }}>
        {EDICIONES.map(([n, fecha, lugar]) => (
          <div key={n} style={{ ...caja, display: 'flex', gap: 14, flexWrap: 'wrap', alignItems: 'center' }}>
            <strong style={{ minWidth: 34, color: 'var(--color-purple-light)' }}>{n}</strong>
            <span style={{ fontSize: 14, fontWeight: 700, minWidth: 170 }}>{fecha}</span>
            <span style={{ ...gris, fontSize: 13, flex: 1, minWidth: 180 }}>{lugar}</span>
            {n === 'VI' && <Link href="/eventos/la-velada-del-ano-6" style={{ ...link, fontSize: 13 }}>Ver resultados →</Link>}
          </div>
        ))}
      </div>

      <section style={{ maxWidth: 780 }}>
        <h2 style={h2}>Preguntas frecuentes</h2>
        {FAQ.map(([q, a]) => (
          <div key={q} style={{ marginBottom: 14 }}>
            <h3 style={{ fontSize: 15, fontWeight: 700, margin: '0 0 3px' }}>{q}</h3>
            <p style={{ ...gris, margin: 0, fontSize: 14, lineHeight: 1.6 }}>{a}</p>
          </div>
        ))}
      </section>
    </Shell>
  );
}
