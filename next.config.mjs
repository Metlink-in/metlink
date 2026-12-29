/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  async redirects() {
    return [
      // One host only: metlinkai.com -> www.metlinkai.com, keeping the path.
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'metlinkai.com' }],
        destination: 'https://www.metlinkai.com/:path*',
        permanent: true,
      },
      // Links the old footer pointed to that did not exist.
      { source: '/services/creative-media/:path*', destination: '/services/digital-marketing', permanent: true },
      { source: '/services/ai-automation/:path*', destination: '/services/automation-first', permanent: true },
      { source: '/services/digital-marketing/seo-content', destination: '/services/digital-marketing/seo', permanent: true },
      { source: '/services/software-development/web-development', destination: '/services/software-development/website-development', permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
          { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
        ],
      },
      {
        // Cache static video/audio assets at the CDN edge for 7 days.
        // This prevents Vercel from re-fetching hero videos from origin on
        // every visitor, which was the main driver of Fast Origin Transfer overages.
        source: '/:path*.(mp4|webm|mov|ogg|mp3)',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=604800, stale-while-revalidate=86400' },
        ],
      },
      {
        // Static assets (images, fonts, SVGs) cached for 1 year.
        source: '/:path*.(svg|png|jpg|jpeg|gif|ico|woff|woff2|ttf|otf)',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
    ];
  },
}

export default nextConfig
