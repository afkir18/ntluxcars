import { ImageResponse } from 'next/og';

export const runtime = 'edge';

export const alt = 'NT LUX CARS - Luxury Car Rental Morocco';
export const size = {
  width: 1200,
  height: 630,
};

export const contentType = 'image/png';

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: 'linear-gradient(135deg, #0B0B0B 0%, #1A1A1A 50%, #0B0B0B 100%)',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '60px',
        }}
      >
        <div
          style={{
            width: '80px',
            height: '80px',
            borderRadius: '20px',
            background: 'linear-gradient(135deg, #FF5A1F 0%, #FF7A4F 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '30px',
          }}
        >
          <svg width="40" height="40" viewBox="0 0 24 24" fill="white">
            <path d="M19 5h-2V3a1 1 0 00-2 0v2H9V3a1 1 0 00-2 0v2H5a3 3 0 00-3 3v10a3 3 0 003 3h14a3 3 0 003-3V8a3 3 0 00-3-3zm-7 12a4 4 0 110-8 4 4 0 010 8z"/>
          </svg>
        </div>
        <h1
          style={{
            fontSize: '72px',
            fontWeight: 'bold',
            color: 'white',
            marginBottom: '20px',
            fontFamily: 'sans-serif',
          }}
        >
          NT <span style={{ color: '#FF5A1F' }}>LUX</span> CARS
        </h1>
        <p
          style={{
            fontSize: '32px',
            color: 'rgba(255,255,255,0.7)',
            fontFamily: 'sans-serif',
          }}
        >
          Luxury Car Rental in Morocco
        </p>
        <div
          style={{
            marginTop: '40px',
            display: 'flex',
            gap: '20px',
            fontSize: '20px',
            color: 'rgba(255,255,255,0.5)',
          }}
        >
          <span>Marrakech</span>
          <span>•</span>
          <span>Casablanca</span>
          <span>•</span>
          <span>Agadir</span>
          <span>•</span>
          <span>Tangier</span>
          <span>•</span>
          <span>Rabat</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
