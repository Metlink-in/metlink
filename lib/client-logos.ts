import { createHash } from 'crypto';

export interface ClientLogo { name: string; industry: string; color: string; logo?: string }

export const logoId = (dataUri: string) => createHash('sha1').update(dataUri).digest('hex').slice(0, 16);

/**
 * Logos uploaded in the admin panel are stored as base64 data URIs. Point the
 * page at an image URL instead, so the picture is never inlined in the HTML.
 */
export function withLogoUrls(clients: ClientLogo[]): ClientLogo[] {
  return clients.map((c) =>
    c.logo?.startsWith('data:') ? { ...c, logo: `/api/public/client-logo/${logoId(c.logo)}` } : c,
  );
}
