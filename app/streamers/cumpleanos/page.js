import Link from 'next/link';
import { FLAGS, Shell } from '../../components/AgrupacionUI';
import { ListasNav, metaPagina, migas } from '../../components/ListaUI';
import { MESES, streamerSlug } from '../../../lib/agrupaciones';
import { cumplesPorMes } from '../../../lib/efemerides';

const RUTA = '/streamers/cumpleanos';
const TITULO = 'Cumpleaños de streamers';

export const generateMetadata = () => metaPagina({
  title: 'Cumpleaños de Streamers — Calendario Mes a Mes',
  description: `Qué streamer cumple años hoy y este mes: calendario con el cumpleaños de ${cumplesPorMes().flat().length} streamers hispanos de Twitch y Kick.`,
  ruta: RUTA,
});

export default function Page() {
  const meses = cumplesPorMes();
  return (
    <Shell crumbs={[{ label: 'Inicio', href: '/' }, { label: 'Streamers', href: '/streamers' }, { label: TITULO }]}>
      {migas(TITULO, RUTA)}
      <h1 style={{ fontSize: 'clamp(24px, 5vw, 38px)', fontWeight: 800, margin: '20px 0 10px' }}>{TITULO}</h1>
      <p style={{ color: 'var(--color-text-secondary)', fontSize: 15, lineHeight: 1.6, maxWidth: 760 }}>
        El calendario de cumpleaños de {meses.flat().length} streamers hispanos de Twitch y Kick, mes a mes.
      </p>
      <ListasNav actual={RUTA} />
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', margin: '16px 0' }}>
        {MESES.map((m) => <a key={m} href={`#${m}`} className="agr-chip" style={{ fontSize: 12, color: '#fff', textDecoration: 'none', textTransform: 'capitalize', padding: '5px 12px', borderRadius: 'var(--radius-pill)', background: 'var(--bg-card)', border: '1px solid var(--color-border)' }}>{m}</a>)}
      </div>
      {meses.map((lista, i) => (
        <section key={MESES[i]} id={MESES[i]} style={{ marginTop: 28, scrollMarginTop: 80 }}>
          <h2 style={{ fontSize: 18, fontWeight: 800, marginBottom: 10 }}>Streamers que cumplen años en {MESES[i]}</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 230px), 1fr))', gap: 8 }}>
            {lista.map((s) => (
              <Link key={s.id} href={`/${streamerSlug(s)}`} className="agr-card" style={{ display: 'flex', gap: 10, alignItems: 'center', padding: '10px 12px', background: 'var(--bg-card)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', textDecoration: 'none', color: 'inherit' }}>
                <span style={{ minWidth: 26, textAlign: 'center', fontSize: 16, fontWeight: 800, color: 'var(--acento-texto)' }}>{Number(s.birth_day)}</span>
                <span style={{ minWidth: 0 }}>
                  <span style={{ display: 'block', fontSize: 14, fontWeight: 700, color: '#fff', overflowWrap: 'anywhere' }}>{s.display_name} {FLAGS[s.country] ?? ''}</span>
                  {s.birth_year && <span style={{ fontSize: 12, color: 'var(--color-text-secondary)' }}>Nació en {s.birth_year}</span>}
                </span>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </Shell>
  );
}
