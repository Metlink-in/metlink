import { NextRequest, NextResponse } from 'next/server';
import { getSection } from '@/lib/get-section';
import { logoId, type ClientLogo } from '@/lib/client-logos';

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const clients = (await getSection<ClientLogo[]>('clients')) ?? [];
  const match = clients.find((c) => c.logo?.startsWith('data:') && logoId(c.logo) === id);
  const parts = match?.logo?.match(/^data:(image\/[a-z+.-]+);base64,(.+)$/);
  if (!parts) return new NextResponse('Not found', { status: 404 });

  return new NextResponse(new Uint8Array(Buffer.from(parts[2], 'base64')), {
    headers: {
      'Content-Type': parts[1],
      // The id is a hash of the file, so a changed logo gets a new URL.
      'Cache-Control': 'public, max-age=31536000, immutable',
      'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'",
    },
  });
}
