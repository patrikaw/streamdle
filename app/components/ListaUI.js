import Link from 'next/link';
import AvatarImg from './AvatarImg';
import { VivoLinea } from './Vivos';
import { FLAGS, Shell, jsonLd } from './AgrupacionUI';
import { getAvatarUrl } from '../../data/avatars';
import { fetchTwitchAvatars } from '../../lib/twitch-server';
import { SITE } from '../../lib/agrupaciones';
import { LISTAS_NAV, listaDe } from '../../lib/listas';

export function metaPagina({ title, description, ruta }) {
  const url = `${SITE}${ruta}`;
  const images = [{ url: `${SITE}/og-image.jpg`, width: 1200, height: 630 }];
  return {
    title, description,
    openGraph: { title, description, url, siteName: 'Streamdle', locale: 'es_ES', type: 'website', images },
    twitter: { card: 'summary_large_image', title, description, images: [images[0].url] },
    alternates: { canonical: url },
  };
}

export function metaLista(slug) {
  const l = listaDe(slug);
  return metaPagina({ title: l.title, description: l.texto.split(' Por país:')[0], ruta: `/streamers/${slug}` });
}

export const migas = (titulo, ruta) => jsonLd({
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${SITE}/` },
    { '@type': 'ListItem', position: 2, name: 'Streamers', item: `${SITE}/streamers` },
    { '@type': 'ListItem', position: 3, name: titulo, item: `${SITE}${ruta}` },
  ],
});

export function ListasNav({ actual }) {
  return (
    <nav aria-label="Más rankings" style={{ display: 'flex', gap: 8, flexWrap: 'wrap', margin: '16px 0 4px' }}>
      {[{ href: '/streamers', label: '🏆 Ranking general' }, ...LISTAS_NAV].map((l) => (
        <Link key={l.href} href={l.href} className="agr-chip" style={{ background: l.href === actual ? 'var(--acento, var(--color-purple))' : 'var(--bg-card)', border: '1px solid var(--color-border)', color: '#fff', borderRadius: 'var(--radius-pill)', padding: '6px 14px', fontSize: 12, fontWeight: 600, textDecoration: 'none' }}>{l.label}</Link>
      ))}
    </nav>
  );
}

export default async function Lista({ slug }) {
  const l = listaDe(slug);
  const ruta = `/streamers/${slug}`;
  const avatares = await fetchTwitchAvatars(l.filas.map((s) => s.twitch).filter(Boolean));
  return (
    <Shell crumbs={[{ label: 'Inicio', href: '/' }, { label: 'Streamers', href: '/streamers' }, { label: l.titulo }]}>
      {migas(l.titulo, ruta)}
      {jsonLd({
        '@context': 'https://schema.org', '@type': 'ItemList', name: l.titulo, url: `${SITE}${ruta}`, numberOfItems: l.filas.length,
        itemListElement: l.filas.map((s, i) => ({ '@type': 'ListItem', position: i + 1, name: s.display_name, url: `${SITE}/${s._slug}` })),
      })}
      <h1 style={{ fontSize: 'clamp(24px, 5vw, 38px)', fontWeight: 800, margin: '20px 0 10px' }}>{l.titulo}</h1>
      <p style={{ color: 'var(--color-text-secondary)', fontSize: 15, lineHeight: 1.6, maxWidth: 760 }}>{l.texto}</p>
      <ListasNav actual={ruta} />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 290px), 1fr))', gap: 10, marginTop: 20 }}>
        {l.filas.map((s, i) => (
          <Link key={s.id} href={`/${s._slug}`} className="agr-card" style={{ display: 'flex', alignItems: 'center', gap: 12, background: 'var(--bg-card)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', padding: '12px 14px', textDecoration: 'none', color: 'inherit' }}>
            <div style={{ minWidth: 26, fontSize: 12, fontWeight: 700, textAlign: 'right', color: i < 3 ? 'var(--acento-texto, var(--color-purple-light))' : 'var(--color-text-secondary)' }}>#{i + 1}</div>
            <AvatarImg url={getAvatarUrl(s, avatares)} name={s.display_name} size={48} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                <span style={{ fontSize: 14, fontWeight: 700, color: '#fff', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: 170 }}>{s.display_name}</span>
                <span style={{ fontSize: 12 }}>{FLAGS[s.country] ?? '🌍'}</span>
              </div>
              <div style={{ fontSize: 12, color: 'var(--color-text-secondary)', marginTop: 3 }}>{s.detalle}</div>
              <VivoLinea slug={s._slug} />
            </div>
          </Link>
        ))}
      </div>
      <h2 style={{ fontSize: 18, fontWeight: 800, margin: '36px 0 10px' }}>Preguntas frecuentes</h2>
      {l.preguntas.map(([q, a]) => (
        <div key={q} style={{ marginBottom: 16, maxWidth: 760 }}>
          <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 4 }}>{q}</h3>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: 14, lineHeight: 1.6 }}>{a}</p>
        </div>
      ))}
    </Shell>
  );
}
