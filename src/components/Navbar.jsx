import { useState, useEffect } from 'react'
import { GOLD, CREAM } from '../utils'

const NAV_LINKS = ['Home', 'Menu', 'Events', 'Gallery', 'Contact']

export default function Navbar({ page, setPage }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768)

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768)
    }

    const handleScroll = () => {
      setScrolled(window.scrollY > 75)
    }

    handleResize()
    handleScroll()

    window.addEventListener('resize', handleResize)
    window.addEventListener('scroll', handleScroll)

    return () => {
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  const go = (p) => { setPage(p); setMenuOpen(false) }

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
      padding: isMobile ? '0 1rem' : '0 clamp(1rem,4vw,3.5rem)',
      background: scrolled ? 'rgba(6,9,6,0.96)' : 'transparent',
      backdropFilter: scrolled ? 'blur(18px)' : 'none',
      borderBottom: scrolled ? '1px solid rgba(201,168,76,0.14)' : 'none',
      transition: 'all 0.45s cubic-bezier(.4,0,.2,1)',
    }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', height: 68, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>

        {/* Logo */}
        <div onClick={() => go('Home')} style={{ cursor: 'pointer', userSelect: 'none' }}>
          <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 'clamp(1.2rem,2.2vw,1.65rem)', fontWeight: 700, color: GOLD, letterSpacing: '0.07em', lineHeight: 1 }}>
            SHERWOODS
          </div>
          <div style={{ fontSize: isMobile ? '0.42rem' : '0.5rem', color: 'rgba(201,168,76,0.55)', letterSpacing: '0.32em', textTransform: 'uppercase', marginTop: 3 }}>
            Restaurant &amp; Bar · Bhopal
          </div>
        </div>

        {/* Desktop Links */}
        <div
          style={{
            display: isMobile ? 'none' : 'flex',
            gap: '2.2rem',
            alignItems: 'center'
          }}
        >
          {NAV_LINKS.map(l => (
            <button
              key={l}
              onClick={() => go(l)}
              style={{
                background: 'none', border: 'none', cursor: 'pointer',
                fontFamily: "'Outfit',sans-serif", fontSize: '0.72rem',
                fontWeight: 400, letterSpacing: '0.18em', textTransform: 'uppercase',
                color: page === l ? GOLD : 'rgba(240,235,224,0.72)',
                borderBottom: page === l ? `1px solid ${GOLD}` : '1px solid transparent',
                padding: '3px 0', transition: 'color 0.3s, border-color 0.3s',
              }}
            >
              {l}
            </button>
          ))}
          <button
            onClick={() => go('Contact')}
            style={{
              fontFamily: "'Outfit',sans-serif", fontSize: '0.68rem',
              fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase',
              color: GOLD, border: `1px solid ${GOLD}`,
              padding: '9px 20px', cursor: 'pointer', background: 'transparent',
              transition: 'all 0.3s',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = GOLD; e.currentTarget.style.color = '#060906' }}
            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = GOLD }}
          >
            Book Table
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          style={{
            display: isMobile ? 'flex' : 'none',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: 5,
            background: 'transparent',
            border: 'none',
            cursor: 'pointer',
            padding: 0,
            width: 32,
            height: 32
          }}
        >
          <span style={{ height: 1.5, width: 24, background: GOLD, display: 'block' }} />
          <span style={{ height: 1.5, width: 24, background: GOLD, display: 'block' }} />
          <span style={{ height: 1.5, width: 24, background: GOLD, display: 'block' }} />
        </button>

        {/* Mobile Dropdown */}
        {menuOpen && isMobile && (
          <div
            style={{
              position: 'absolute',
              top: 68,
              left: 0,
              right: 0,
              background: 'rgba(6,9,6,0.98)',
              backdropFilter: 'blur(18px)',
              borderBottom: '1px solid rgba(201,168,76,0.14)',
              padding: '1rem 1.5rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem'
            }}
          >
            {NAV_LINKS.map(l => (
              <button
                key={l}
                onClick={() => go(l)}
                style={{
                  background: 'none',
                  border: 'none',
                  textAlign: 'left',
                  color: page === l ? GOLD : CREAM,
                  fontFamily: "'Outfit',sans-serif",
                  fontSize: '0.82rem',
                  letterSpacing: '0.16em',
                  textTransform: 'uppercase',
                  padding: '0.45rem 0',
                  cursor: 'pointer'
                }}
              >
                {l}
              </button>
            ))}

            <button
              onClick={() => go('Contact')}
              style={{
                marginTop: '0.5rem',
                fontFamily: "'Outfit',sans-serif",
                fontSize: '0.72rem',
                fontWeight: 600,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: GOLD,
                border: `1px solid ${GOLD}`,
                padding: '11px 16px',
                cursor: 'pointer',
                background: 'transparent'
              }}
            >
              Book Table
            </button>
          </div>
        )}
      </div>
    </nav>
  )
}
