import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  async headers() {
    return [
      // Audio samples: 1 year immutable cache — Vercel CDN edge
      {
        source: '/audio/:path*',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
      // Fonts
      {
        source: '/fonts/:path*',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
      // Security headers for all routes
      {
        source: '/(.*)',
        headers: [
          { key: 'X-DNS-Prefetch-Control', value: 'on' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'origin-when-cross-origin' },
        ],
      },
    ]
  },
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  // Tone.js needs to be transpiled for Next.js
  transpilePackages: ['tone'],
}

export default nextConfig
