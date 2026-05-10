import { GOLD, CREAM } from '../utils'

export function GoldDivider() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.9rem', maxWidth: 180 }}>
      <div style={{ flex: 1, height: 1, background: `linear-gradient(to right, transparent, ${GOLD})` }} />
      <div style={{ width: 6, height: 6, background: GOLD, transform: 'rotate(45deg)', flexShrink: 0 }} />
      <div style={{ flex: 1, height: 1, background: `linear-gradient(to left, transparent, ${GOLD})` }} />
    </div>
  )
}

export function SectionHeader({ eyebrow, title, subtitle, center = true }) {
  const align = center ? 'center' : 'left'
  return (
    <div style={{ textAlign: align, marginBottom: '3.5rem' }}>
      <div style={{
        fontFamily: "'Outfit', sans-serif", fontSize: '0.62rem',
        letterSpacing: '0.4em', color: 'rgba(201,168,76,0.78)',
        textTransform: 'uppercase', marginBottom: '0.9rem',
      }}>
        {eyebrow}
      </div>
      <h2 style={{
        fontFamily: "'Cormorant Garamond', serif",
        fontSize: 'clamp(2rem,5vw,3.4rem)',
        fontWeight: 600, color: CREAM, margin: '0 0 1.4rem', lineHeight: 1.08,
      }}>
        {title}
      </h2>
      <div style={{ display: 'flex', justifyContent: center ? 'center' : 'flex-start' }}>
        <GoldDivider />
      </div>
      {subtitle && (
        <p style={{
          fontFamily: "'Outfit', sans-serif", fontSize: '0.88rem',
          color: 'rgba(240,235,224,0.48)', lineHeight: 1.8,
          maxWidth: 520, margin: '1.2rem auto 0', fontWeight: 300,
        }}>
          {subtitle}
        </p>
      )}
    </div>
  )
}
