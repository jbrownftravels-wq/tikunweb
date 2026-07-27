import { ImageResponse } from 'next/og'

export const size = { width: 32, height: 32 }
export const contentType = 'image/png'

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: 7,
          background: '#11112B',
        }}
      >
        <span
          style={{
            fontSize: 20,
            fontWeight: 700,
            background: 'linear-gradient(135deg, #92DEED, #6366F1)',
            backgroundClip: 'text',
            color: '#92DEED',
          }}
        >
          T
        </span>
      </div>
    ),
    { ...size }
  )
}
