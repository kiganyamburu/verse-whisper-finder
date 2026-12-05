import { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'VerseFinder - Bible Verse Identifier',
    short_name: 'VerseFinder',
    description: 'Discover Bible verses through voice recognition - like Shazam for scripture.',
    start_url: '/',
    display: 'standalone',
    background_color: '#0B1120',
    theme_color: '#3b82f6',
    orientation: 'portrait',
    icons: [
      {
        src: '/icon-192.png?v=xmas2',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/icon-512.png?v=xmas2',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/icon.svg?v=xmas2',
        sizes: 'any',
        type: 'image/svg+xml',
        purpose: 'any',
      },
    ],
  };
}
