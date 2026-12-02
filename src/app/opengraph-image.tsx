import { ImageResponse } from 'next/og'

export const alt = 'Limas Luxury Abayas — abayas, kaftans and modest wear'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function Image() {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        background: '#0a0a0a',
        padding: 72,
        fontFamily: 'serif',
      }}
    >
      <div style={{ fontSize: 30, letterSpacing: 8, textTransform: 'uppercase', color: '#d4b98c' }}>
        Limas Luxury Abayas
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        <div style={{ fontSize: 96, lineHeight: 1, color: '#fafafa' }}>Luxury in</div>
        <div style={{ fontSize: 96, lineHeight: 1, fontStyle: 'italic', color: '#d4b98c' }}>Modesty.</div>
      </div>
      <div style={{ fontSize: 30, color: '#a1a1aa' }}>Abayas · Kaftans · Jilbabs · Hijabs</div>
    </div>,
    size
  )
}
