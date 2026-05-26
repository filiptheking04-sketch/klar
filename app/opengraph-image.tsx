import { ImageResponse } from 'next/og'

export const runtime = 'edge'
export const alt = 'KLAR — Komplett klädvårdskit'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'flex-start',
          width: '100%',
          height: '100%',
          backgroundColor: '#F7F6F2',
          padding: '80px 96px',
          boxSizing: 'border-box',
        }}
      >
        <div
          style={{
            fontSize: 16,
            color: '#9A9A8E',
            fontWeight: 400,
            letterSpacing: '0.2em',
            marginBottom: 32,
            textTransform: 'uppercase',
          }}
        >
          Klädvårdskit
        </div>
        <div
          style={{
            fontSize: 112,
            color: '#1A1A1A',
            fontWeight: 700,
            letterSpacing: '-0.03em',
            lineHeight: 0.9,
            marginBottom: 36,
          }}
        >
          KLAR
        </div>
        <div
          style={{
            fontSize: 34,
            color: '#1A1A1A',
            fontWeight: 400,
            lineHeight: 1.3,
            maxWidth: 640,
            marginBottom: 40,
          }}
        >
          Få dina favoritplagg att se nya ut igen.
        </div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 24,
          }}
        >
          <div
            style={{
              fontSize: 22,
              color: '#9A9A8E',
              fontWeight: 400,
            }}
          >
            Starter Kit — 449 kr
          </div>
          <div
            style={{
              width: 4,
              height: 4,
              borderRadius: '50%',
              backgroundColor: '#9A9A8E',
            }}
          />
          <div
            style={{
              fontSize: 22,
              color: '#9A9A8E',
              fontWeight: 400,
            }}
          >
            Fri frakt
          </div>
          <div
            style={{
              width: 4,
              height: 4,
              borderRadius: '50%',
              backgroundColor: '#9A9A8E',
            }}
          />
          <div
            style={{
              fontSize: 22,
              color: '#9A9A8E',
              fontWeight: 400,
            }}
          >
            klarkit.se
          </div>
        </div>
        <div
          style={{
            position: 'absolute',
            right: 96,
            top: '50%',
            transform: 'translateY(-50%)',
            width: 320,
            height: 320,
            borderRadius: 24,
            backgroundColor: '#E5E4DE',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              fontSize: 18,
              color: '#9A9A8E',
              fontWeight: 400,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
            }}
          >
            Produktbild
          </div>
        </div>
      </div>
    ),
    { ...size }
  )
}
