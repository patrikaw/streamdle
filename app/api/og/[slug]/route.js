import { ImageResponse } from 'next/og';
import { STREAMERS } from '../../../../data/streamers';
import { fetchTwitchAvatars } from '../../../../lib/twitch-server';
import { PAIS } from '../../../../lib/listas';
import { fmtNum } from '../../../../lib/formato';

const slugDe = (s) => s.display_name.toLowerCase().replace(/\s+/g, '-');

const NAVEGADOR = { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' };

async function urlFoto(s) {
  if (s.twitch) return (await fetchTwitchAvatars([s.twitch]))[s.twitch.toLowerCase()]?.avatar;
  const r = await fetch(`https://kick.com/api/v2/channels/${encodeURIComponent(s.kick.split('/')[0])}`, { headers: { Accept: 'application/json', ...NAVEGADOR }, signal: AbortSignal.timeout(4000) });
  return r.ok ? (await r.json()).user?.profile_pic : null;
}

// El generador de imágenes no lee WebP (el formato de Kick), así que la foto se pasa a JPEG. Sin foto, va la inicial.
async function fotoDe(s) {
  try {
    const url = await urlFoto(s);
    if (!url) return null;
    const r = await fetch(url, { headers: NAVEGADOR, signal: AbortSignal.timeout(5000) });
    if (!r.ok) return null;
    const { default: sharp } = await import('sharp');
    const jpg = await sharp(Buffer.from(await r.arrayBuffer())).resize(360, 360, { fit: 'cover' }).jpeg({ quality: 85 }).toBuffer();
    return `data:image/jpeg;base64,${jpg.toString('base64')}`;
  } catch { return null; }
}

export async function GET(_req, { params }) {
  const { slug } = await params;
  const s = STREAMERS.find((x) => slugDe(x) === slug.toLowerCase());
  if (!s) return new Response('No encontrado', { status: 404 });
  const foto = await fotoDe(s);
  const datos = [['Seguidores', s.total_followers], ['Peak', s.peak_viewers], ['Horas en vivo', s.total_hours]].filter(([, v]) => v > 0);
  const largo = s.display_name.length;
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 64, color: '#fff', background: 'linear-gradient(135deg, #0d0d14 0%, #1a1a2e 55%, #3b1d80 100%)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 52 }}>
          {foto
            ? <img src={foto} width={300} height={300} alt="" style={{ borderRadius: 150, border: '8px solid #7c3aed' }} />
            : <div style={{ width: 300, height: 300, borderRadius: 150, border: '8px solid #7c3aed', background: '#1a1a2e', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 150 }}>{s.display_name[0].toUpperCase()}</div>}
          <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
            <div style={{ fontSize: largo > 16 ? 58 : largo > 11 ? 74 : 96, lineHeight: 1.1 }}>{s.display_name}</div>
            <div style={{ fontSize: 36, color: '#b8b8cc', marginTop: 14 }}>{[PAIS[s.country], [s.twitch && 'Twitch', s.kick && 'Kick'].filter(Boolean).join(' y ')].filter(Boolean).join(' · ')}</div>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', gap: 56 }}>
            {datos.map(([k, v]) => (
              <div key={k} style={{ display: 'flex', flexDirection: 'column' }}>
                <div style={{ fontSize: 26, color: '#b8b8cc' }}>{k}</div>
                <div style={{ fontSize: 52 }}>{fmtNum(v)}</div>
              </div>
            ))}
          </div>
          <div style={{ fontSize: 34, color: '#53fc18' }}>streamdle.net</div>
        </div>
      </div>
    ),
    { width: 1200, height: 630, headers: { 'Cache-Control': foto ? 'public, max-age=86400, s-maxage=604800' : 'public, s-maxage=600' } },
  );
}
