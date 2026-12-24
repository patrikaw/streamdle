import { NextResponse } from 'next/server';
import { efemerides } from '../../../lib/efemerides';

export const dynamic = 'force-dynamic';

export async function GET() {
  return NextResponse.json(efemerides(), { headers: { 'Cache-Control': 'public, s-maxage=1800, stale-while-revalidate=3600' } });
}
