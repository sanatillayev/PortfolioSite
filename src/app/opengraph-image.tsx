import { ImageResponse } from 'next/og'

export const runtime = 'edge'

export const alt =
  'Bilol Sanatillaev — iOS Engineer · Swift, SwiftUI, UIKit · 20+ apps shipped'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background:
            'radial-gradient(1200px 600px at 80% -10%, #11305c 0%, #000000 55%)',
          color: '#f5f5f7',
          padding: '80px',
          fontFamily: 'sans-serif',
        }}
      >
        {/* Top row — eyebrow */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            fontSize: '26px',
            letterSpacing: '6px',
            textTransform: 'uppercase',
            color: '#2997ff',
          }}
        >
          <div
            style={{
              width: '56px',
              height: '56px',
              borderRadius: '14px',
              background: '#2997ff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#000',
              fontSize: '34px',
              fontWeight: 800,
            }}
          >
            B
          </div>
          iOS Engineer
        </div>

        {/* Headline */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div
            style={{
              fontSize: '86px',
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: '-2px',
            }}
          >
            Bilol Sanatillaev
          </div>
          <div style={{ fontSize: '40px', color: '#a1a1a6', lineHeight: 1.2 }}>
            Swift · SwiftUI · UIKit · Clean Architecture
          </div>
        </div>

        {/* Bottom row — stats + domain */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            fontSize: '30px',
          }}
        >
          <div style={{ display: 'flex', gap: '40px', color: '#f5f5f7' }}>
            <span style={{ display: 'flex' }}>20+ apps shipped</span>
            <span style={{ display: 'flex', color: '#2997ff' }}>
              Fintech · HealthTech · Crypto
            </span>
          </div>
          <div style={{ display: 'flex', color: '#a1a1a6' }}>sanatillayev.com</div>
        </div>
      </div>
    ),
    { ...size }
  )
}
