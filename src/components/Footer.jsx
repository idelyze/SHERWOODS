import { GOLD, CREAM } from '../utils'

export default function Footer({ setPage }) {
  const links = ['Home', 'Menu', 'Events', 'Gallery', 'Contact']
  return (
    <footer style={{ background: '#040704', padding: '3.5rem clamp(1rem,4vw,3.5rem) 1.8rem', borderTop: '1px solid rgba(201,168,76,0.09)' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: '3rem', marginBottom: '2.5rem' }}>

          {/* Brand */}
          <div>
            <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: '1.75rem', fontWeight: 700, color: GOLD, letterSpacing: '0.07em', marginBottom: '0.4rem' }}>
              SHERWOODS
            </div>
            <div style={{ fontSize: '0.5rem', color: 'rgba(201,168,76,0.5)', letterSpacing: '0.32em', textTransform: 'uppercase', marginBottom: '1.3rem' }}>
              Restaurant &amp; Bar · Bhopal
            </div>
            <p style={{ fontSize: '0.8rem', color: 'rgba(240,235,224,0.38)', lineHeight: 1.8, maxWidth: 320, fontWeight: 300 }}>
              A premier dining destination in Bhopal — where premium cuisine, crafted cocktails, and warm hospitality converge for an unforgettable experience.
            </p>
            <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.4rem' }}>
              {[
                { label: 'Instagram', href: 'https://www.instagram.com/sherwoods.restaurant/', path: 'M16 2H8a6 6 0 0 0-6 6v8a6 6 0 0 0 6 6h8a6 6 0 0 0 6-6V8a6 6 0 0 0-6-6zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm4.5-9a1 1 0 1 1 0-2 1 1 0 0 1 0 2z' },
                { label: 'Facebook', href: 'https://www.facebook.com/p/Sherwoods-Restaurant-61566836334021/', path: 'M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z' },
              ].map(s => (
                <a key={s.label} href={s.href} target="_blank" rel="noreferrer"
                  style={{ width: 34, height: 34, border: '1px solid rgba(201,168,76,0.22)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'rgba(201,168,76,0.55)', transition: 'all 0.3s', textDecoration: 'none' }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = GOLD; e.currentTarget.style.color = GOLD }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(201,168,76,0.22)'; e.currentTarget.style.color = 'rgba(201,168,76,0.55)' }}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d={s.path}/></svg>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <div style={{ fontSize: '0.68rem', letterSpacing: '0.25em', color: GOLD, textTransform: 'uppercase', marginBottom: '1.4rem' }}>Quick Links</div>
            {links.map(l => (
              <button key={l} onClick={() => setPage(l)}
                style={{ display: 'block', background: 'none', border: 'none', cursor: 'pointer', fontFamily: "'Outfit',sans-serif", fontSize: '0.8rem', color: 'rgba(240,235,224,0.38)', textAlign: 'left', padding: 0, marginBottom: '0.7rem', transition: 'color 0.3s' }}
                onMouseEnter={e => e.target.style.color = 'rgba(240,235,224,0.88)'}
                onMouseLeave={e => e.target.style.color = 'rgba(240,235,224,0.38)'}
              >{l}</button>
            ))}
          </div>

          {/* Contact */}
          <div>
            <div style={{ fontSize: '0.68rem', letterSpacing: '0.25em', color: GOLD, textTransform: 'uppercase', marginBottom: '1.4rem' }}>Contact</div>
            <p style={{ fontSize: '0.8rem', color: 'rgba(240,235,224,0.38)', lineHeight: 1.7, marginBottom: '0.9rem' }}>
              Plot No.2/110, Canal Road,<br />Bawadiya Kalan, Bhopal 462039
            </p>
            <a href="tel:+919244291400" style={{ display: 'block', fontSize: '0.8rem', color: 'rgba(201,168,76,0.6)', textDecoration: 'none', marginBottom: '0.9rem' }}>
              +91 92442 91400
            </a>
            <p style={{ fontSize: '0.8rem', color: 'rgba(240,235,224,0.38)' }}>Open Daily: 11:00 AM – 11:59 PM</p>
          </div>
        </div>

        <div style={{ borderTop: '1px solid rgba(201,168,76,0.07)', paddingTop: '1.4rem', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
          <span style={{ fontSize: '0.68rem', color: 'rgba(240,235,224,0.22)' }}>© 2025 Sherwoods Restaurant &amp; Bar. All rights reserved.</span>
          <span style={{ fontSize: '0.68rem', color: 'rgba(240,235,224,0.22)' }}>Bhopal, Madhya Pradesh, India</span>
        </div>
      </div>
    </footer>
  )
}
