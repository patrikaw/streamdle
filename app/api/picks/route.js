import PICKS from '../../../data/picks-fijos.json';

const HORA = 3600000;
const iso = (ms) => new Date(ms).toISOString().slice(0, 10);
const delDia = (dia) => Object.fromEntries(Object.entries(PICKS).map(([juego, dias]) => [juego, dias[dia] ?? null]));

// Solo entrega un día que ya haya empezado en algún lugar del mundo (UTC+14) y no haya terminado en todos (UTC-12).
// Con el reloj del dispositivo mal puesto se responde con el día UTC actual.
export async function GET(request) {
  const pedido = new URL(request.url).searchParams.get('d') || '';
  const ahora = Date.now();
  const inicio = /^\d{4}-\d{2}-\d{2}$/.test(pedido) ? Date.parse(`${pedido}T00:00:00Z`) : NaN;
  const valido = inicio <= ahora + 14 * HORA && inicio + 24 * HORA > ahora - 12 * HORA;
  const dia = valido ? pedido : iso(ahora);
  const hoy = delDia(dia);
  if (!hoy.classic) return Response.json({ error: 'sin datos' }, { status: 503, headers: { 'Cache-Control': 'no-store' } });
  return Response.json({ hoy, ayer: delDia(iso(Date.parse(`${dia}T00:00:00Z`) - 24 * HORA)) }, {
    headers: { 'Cache-Control': valido ? 'public, s-maxage=3600' : 'no-store' },
  });
}
