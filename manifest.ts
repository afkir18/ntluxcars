import { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'NT LUX CARS - Luxury Car Rental Morocco',
    short_name: 'NT LUX CARS',
    description: 'Premium luxury car rental marketplace in Morocco. Rent Mercedes, BMW, Porsche, Range Rover in Marrakech, Casablanca, Agadir & more.',
    start_url: '/',
    display: 'standalone',
    background_color: '#0B0B0B',
    theme_color: '#FF5A1F',
    icons: [
      {
        src: '/icon-192x192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icon-512x512.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };
}
