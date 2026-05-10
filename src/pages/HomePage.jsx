import { useState, useEffect } from 'react'
import FadeUp from '../components/FadeUp'
import { SectionHeader, GoldDivider } from '../components/SectionHeader'
import { GOLD, CREAM } from '../utils'

/* ── Hero ── */
function Hero({ setPage }) {
  const [loaded, setLoaded] = useState(false)
  useEffect(() => { const t = setTimeout(() => setLoaded(true), 100); return () => clearTimeout(t) }, [])

  const fade = (delay) => ({
    opacity: loaded ? 1 : 0,
    transform: loaded ? 'translateY(0)' : 'translateY(28px)',
    transition: `opacity 0.9s ease ${delay}s, transform 0.9s ease ${delay}s`,
  })

  return (
    <section style={{ position: 'relative', height: '100vh', minHeight: 560, overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ position: 'absolute', inset: 0, backgroundImage: `url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=90')`, backgroundSize: 'cover', backgroundPosition: 'center', transform: 'scale(1.06)', filter: 'brightness(0.42)' }} />
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(160deg,rgba(6,9,6,.88) 0%,rgba(6,9,6,.62) 45%,rgba(6,9,6,.92) 100%)' }} />
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 60% 40%,rgba(0,0,0,0.08) 15%,rgba(6,9,6,.82) 100%)' }} />

      <div style={{ position: 'relative', textAlign: 'center', padding: '0 clamp(1rem,6vw,5rem)' }}>
        <div style={{ ...fade(0.3), width: 55, height: 1, background: GOLD, margin: '0 auto 1.4rem' }} />
        <div style={{ 
          ...fade(0.5), 
          fontSize: '0.65rem', 
          letterSpacing: '0.42em', 
          color: 'rgba(201,168,76,0.95)', 
          textTransform: 'uppercase', 
          marginBottom: '0.9rem',
          textShadow: '0 2px 12px rgba(0,0,0,0.45)',
        }}>
          Multi Cuisine Restaurant &amp; Bar · Bhopal
        </div>
        <h1 style={{ ...fade(0.7), fontFamily: "'Cormorant Garamond',serif", fontSize: 'clamp(3.8rem,10vw,8.5rem)', fontWeight: 700, color: CREAM, lineHeight: 0.92, letterSpacing: '0.02em', margin: '0 0 1.4rem' }}>
          Sherwoo<span style={{ color: GOLD }}>ds</span>
        </h1>
        <p style={{ 
          ...fade(0.9), 
          fontSize: 'clamp(.85rem,1.8vw,1.1rem)', 
          color: 'rgba(240,235,224,0.9)', 
          fontWeight: 300, 
          letterSpacing: '0.06em', 
          maxWidth: 420, 
          margin: '0 auto 2.6rem',
          textShadow: '0 2px 14px rgba(0,0,0,0.45)',
        }}>
          Where Great Food Meets Great Atmosphere
        </p>
        <div style={{ ...fade(1.1), display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Btn onClick={() => setPage('Contact')} primary>Book a Table</Btn>
          <Btn onClick={() => setPage('Menu')}>Explore Menu</Btn>
        </div>
        <div style={{ ...fade(0.3), width: 55, height: 1, background: GOLD, margin: '2.4rem auto 0' }} />
      </div>

      <div style={{ position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.4rem', opacity: 0.5, animation: 'heroBounce 2.2s infinite' }}>
        <span style={{ fontSize: '0.55rem', letterSpacing: '0.3em', textTransform: 'uppercase' }}>Scroll</span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={GOLD} strokeWidth="2"><polyline points="6 9 12 15 18 9"/></svg>
      </div>
    </section>
  )
}

/* ── Reusable Btn ── */
function Btn({ children, onClick, primary }) {
  const [hover, setHover] = useState(false)
  const base = { fontFamily: "'Outfit',sans-serif", fontSize: '0.76rem', fontWeight: primary ? 600 : 400, letterSpacing: '0.16em', textTransform: 'uppercase', border: 'none', padding: '13px 32px', cursor: 'pointer', transition: 'all 0.3s' }
  const style = primary
    ? { ...base, background: hover ? 'rgba(201,168,76,0.85)' : GOLD, color: '#060906' }
    : { ...base, background: hover ? 'rgba(240,235,224,0.07)' : 'transparent', color: CREAM, border: '1px solid rgba(240,235,224,0.4)' }
  return <button style={style} onClick={onClick} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>{children}</button>
}

/* ── Experience ── */
const EXPERIENCES = [
  { title: 'Garden View Dining', img: 'https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=600&q=80', desc: 'Dine amidst lush greenery in our enchanting outdoor terrace. A tranquil escape where every meal feels like a private celebration under the open sky.', icon: 'M12 2a10 10 0 0 1 0 20A10 10 0 0 1 12 2z' },
  { title: 'Live Sports Screening', img: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=600&q=80', desc: 'Feel every boundary and wicket on our premium large screens. The ultimate destination to catch IPL, World Cup and major sporting events with great food.', icon: 'M2 3h20v14a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V3zm0 0h20M8 21h8M12 17v4' },
  { title: 'Premium Bar Experience', img: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=600&q=80', desc: 'An expertly curated selection of classic cocktails, premium spirits, and crafted mocktails. Our bar is where every beautiful evening truly begins.', icon: 'M8 22h8M7 10h10L17 2H7l-2 6-2 2 3 10M12 2v8' },
]

function Experience() {
  return (
    <section style={{ padding: 'clamp(4rem,8vw,7rem) clamp(1rem,4vw,3.5rem)', background: '#0a0f0a' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <FadeUp><SectionHeader eyebrow="The Sherwoods Experience" title="A World of Indulgence" subtitle="Every corner of Sherwoods is crafted to delight — from the moment you step in to the last sip of the evening." /></FadeUp>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: '1.5rem' }}>
          {EXPERIENCES.map((e, i) => <ExpCard key={e.title} {...e} delay={i * 0.15} />)}
        </div>
      </div>
    </section>
  )
}

function ExpCard({ title, img, desc, icon, delay }) {
  const [hover, setHover] = useState(false)
  return (
    <FadeUp delay={delay}>
      <div style={{ border: `1px solid ${hover ? 'rgba(201,168,76,0.38)' : 'rgba(201,168,76,0.16)'}`, background: '#0a0f0a', overflow: 'hidden', transition: 'border-color 0.3s, transform 0.3s', transform: hover ? 'translateY(-3px)' : 'translateY(0)' }}
        onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
        <div style={{ height: 210, overflow: 'hidden' }}>
          <img src={img} alt={title} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.55s', transform: hover ? 'scale(1.06)' : 'scale(1)' }} loading="lazy" />
        </div>
        <div style={{ padding: '1.6rem 1.8rem 2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem', marginBottom: '0.9rem' }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={GOLD} strokeWidth="1.5"><path d={icon}/></svg>
            <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: '1.3rem', fontWeight: 600, color: CREAM, margin: 0 }}>{title}</h3>
          </div>
          <p style={{ fontSize: '0.82rem', color: 'rgba(240,235,224,0.5)', lineHeight: 1.8, fontWeight: 300 }}>{desc}</p>
        </div>
      </div>
    </FadeUp>
  )
}

/* ── Signature Dishes ── */
const DISHES = [
  { name: 'Mutton Rogan Josh', cat: 'North Indian', tag: "Chef's Signature", img: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&q=80', desc: 'Slow-cooked tender mutton in aromatic Kashmiri spices. A rich, deeply flavoured classic that defines comfort dining.' },
  { name: 'Asian Platter', cat: 'Asian Cuisine', tag: 'Most Loved', img: 'https://images.unsplash.com/photo-1562802378-063ec186a863?w=600&q=80', desc: 'A curated journey through Asia — crispy dimsums, wok-tossed noodles, and umami-rich sauces on one beautiful plate.' },
  { name: 'Truffle Mushroom Pasta', cat: 'Italian', tag: 'Fan Favourite', img: 'https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?w=600&q=80', desc: 'Al dente fettuccine tossed in black truffle cream sauce, topped with aged parmesan shavings and fresh herbs.' },
  { name: 'Signature Cocktails', cat: 'Bar Special', tag: 'Bar Special', img: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=600&q=80', desc: 'Crafted with precision — bespoke cocktails blending premium spirits, seasonal fruits, and artful presentation in every glass.' },
]

function SignatureDishes({ setPage }) {
  return (
    <section style={{ padding: 'clamp(4rem,8vw,7rem) clamp(1rem,4vw,3.5rem)', background: '#060906' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <FadeUp><SectionHeader eyebrow="Culinary Highlights" title="Signature Creations" subtitle="Our kitchen is a stage where every dish tells a story — crafted with the finest ingredients and soulful attention to detail." /></FadeUp>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))',
          gap: '1px',
          background: 'rgba(201,168,76,0.05)'
        }}>
          {DISHES.map((d, i) => <DishCard key={d.name} {...d} delay={i * 0.1} onClick={() => setPage('Menu')} />)}
        </div>
        <FadeUp delay={0.4}>
          <div style={{ textAlign: 'center', marginTop: '3rem' }}>
            <OutlineBtn onClick={() => setPage('Menu')}>View Full Menu →</OutlineBtn>
          </div>
        </FadeUp>
      </div>
    </section>
  )
}

function DishCard({ name, cat, tag, img, desc, delay, onClick }) {
  const [hover, setHover] = useState(false)
  return (
    <FadeUp delay={delay}>
      <div style={{ background: '#0a0f0a', border: `1px solid ${hover ? 'rgba(201,168,76,0.35)' : 'rgba(201,168,76,0.09)'}`, overflow: 'hidden', cursor: 'pointer', transition: 'border-color 0.3s' }}
        onClick={onClick} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
        <div style={{ height: 250, overflow: 'hidden', position: 'relative' }}>
          <img src={img} alt={name} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.55s', transform: hover ? 'scale(1.08)' : 'scale(1)' }} loading="lazy" />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top,rgba(6,9,6,.88) 0%,transparent 60%)' }} />
          <div style={{ position: 'absolute', top: '1rem', left: '1rem', background: 'rgba(201,168,76,0.13)', border: `1px solid ${GOLD}`, padding: '3px 10px' }}>
            <span style={{ fontSize: '0.58rem', letterSpacing: '0.2em', color: GOLD, textTransform: 'uppercase' }}>{tag}</span>
          </div>
        </div>
        <div style={{ padding: '1.4rem' }}>
          <div style={{ fontSize: '0.58rem', letterSpacing: '0.28em', color: 'rgba(201,168,76,0.65)', textTransform: 'uppercase', marginBottom: '0.4rem' }}>{cat}</div>
          <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: '1.35rem', fontWeight: 600, color: CREAM, marginBottom: '0.6rem' }}>{name}</h3>
          <p style={{ fontSize: '0.78rem', color: 'rgba(240,235,224,0.5)', lineHeight: 1.7, fontWeight: 300 }}>{desc}</p>
        </div>
      </div>
    </FadeUp>
  )
}

/* ── Events Highlight ── */
const EVENTS_HOME = [
  { title: "New Year's Eve Gala", date: 'December 31', badge: 'Annual Gala', img: 'https://images.unsplash.com/photo-1467810563316-b5476525c0f9?w=600&q=80', desc: 'Champagne countdown, live music, and a special gala dinner menu. The grandest night of the year at Sherwoods.' },
  { title: "Valentine's Dinner", date: 'February 14', badge: 'Couples Night', img: 'https://images.unsplash.com/photo-1518057111178-44a106bad636?w=600&q=80', desc: 'Candlelit garden setting, rose petal décor, couples menu, and a complimentary surprise dessert for two.' },
  { title: 'Live Cricket Screening', date: 'Match Days', badge: 'Sports Night', img: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=600&q=80', desc: 'Every ball live on premium screens with special match-day platters and vibrant group energy.' },
  { title: 'Private Celebrations', date: 'By Booking', badge: 'Private Event', img: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=600&q=80', desc: 'Birthdays, anniversaries, corporate dinners — bespoke events tailored to your vision.' },
]

function EventsHighlight({ setPage }) {
  return (
    <section style={{ padding: 'clamp(4rem,8vw,7rem) clamp(1rem,4vw,3.5rem)', background: '#0a0f0a' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <FadeUp><SectionHeader eyebrow="Events & Celebrations" title="Every Occasion, Elevated" subtitle="At Sherwoods, we don't just host events — we craft unforgettable memories for every milestone." /></FadeUp>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(255px,1fr))', gap: '1.5rem' }}>
          {EVENTS_HOME.map((e, i) => <EventCard key={e.title} {...e} delay={i * 0.1} onClick={() => setPage('Events')} />)}
        </div>
      </div>
    </section>
  )
}

function EventCard({ title, date, badge, img, desc, delay, onClick }) {
  const [hover, setHover] = useState(false)
  return (
    <FadeUp delay={delay}>
      <div style={{ border: `1px solid ${hover ? 'rgba(201,168,76,0.38)' : 'rgba(201,168,76,0.14)'}`, background: '#0a0f0a', overflow: 'hidden', cursor: 'pointer', transition: 'border-color 0.3s, transform 0.3s', transform: hover ? 'translateY(-4px)' : 'translateY(0)' }}
        onClick={onClick} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
        <div style={{ height: 190, overflow: 'hidden', position: 'relative' }}>
          <img src={img} alt={title} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.55s', transform: hover ? 'scale(1.06)' : 'scale(1)' }} loading="lazy" />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top,rgba(6,9,6,0.8) 0%,transparent 60%)' }} />
          <div style={{ position: 'absolute', top: '1rem', right: '1rem', background: GOLD, padding: '3px 9px' }}>
            <span style={{ fontSize: '0.55rem', letterSpacing: '0.12em', color: '#060906', textTransform: 'uppercase', fontWeight: 700 }}>{badge}</span>
          </div>
        </div>
        <div style={{ padding: '1.4rem' }}>
          <div style={{ fontSize: '0.58rem', color: 'rgba(201,168,76,0.65)', letterSpacing: '0.22em', textTransform: 'uppercase', marginBottom: '0.45rem' }}>{date}</div>
          <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: '1.25rem', fontWeight: 600, color: CREAM, marginBottom: '0.65rem' }}>{title}</h3>
          <p style={{ fontSize: '0.78rem', color: 'rgba(240,235,224,0.5)', lineHeight: 1.7, fontWeight: 300 }}>{desc}</p>
        </div>
      </div>
    </FadeUp>
  )
}

/* ── Gallery Strip ── */
const GALLERY_IMGS = [
  'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=500&q=80',
  'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=500&q=80',
  'https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=500&q=80',
  'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=500&q=80',
  'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=500&q=80',
  'https://images.unsplash.com/photo-1562802378-063ec186a863?w=500&q=80',
]

function GalleryStrip({ setPage }) {
  return (
    <section style={{ padding: 'clamp(3rem,6vw,6rem) 0', background: '#060906', overflow: 'hidden' }}>
      <FadeUp>
        <div style={{ textAlign: 'center', marginBottom: '2.2rem', padding: '0 clamp(1rem,4vw,3.5rem)' }}>
          <SectionHeader eyebrow="Our Ambiance" title="A Feast for the Eyes" />
        </div>
      </FadeUp>
      <div style={{ display: 'flex', gap: '0.7rem', overflowX: 'auto', paddingLeft: 'clamp(1rem,4vw,3.5rem)', paddingBottom: '0.5rem', scrollbarWidth: 'none' }}>
        {GALLERY_IMGS.map((src, i) => (
          <div key={i} onClick={() => setPage('Gallery')}
            style={{ flexShrink: 0, width: 'clamp(200px,26vw,360px)', height: 'clamp(230px,30vw,400px)', overflow: 'hidden', border: '1px solid rgba(201,168,76,0.09)', cursor: 'pointer' }}>
            <img src={src} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s' }}
              onMouseEnter={e => e.target.style.transform = 'scale(1.07)'}
              onMouseLeave={e => e.target.style.transform = 'scale(1)'} loading="lazy" />
          </div>
        ))}
        <div style={{ flexShrink: 0, width: 40 }} />
      </div>
      <FadeUp delay={0.3}>
        <div style={{ textAlign: 'center', marginTop: '2.5rem', padding: '0 1rem' }}>
          <OutlineBtn onClick={() => setPage('Gallery')}>View Full Gallery →</OutlineBtn>
        </div>
      </FadeUp>
    </section>
  )
}

/* ── Testimonials ── */
const REVIEWS = [
  { name: 'Priya Sharma', text: 'Absolutely stunning ambience and food that touches your soul. The Mutton Rogan Josh is the best in Bhopal. A must-visit for anyone who loves fine dining.', source: 'Google Review' },
  { name: 'Rohan Mehta', text: 'We celebrated our anniversary here and it was simply magical. Garden seating, crafted cocktails, impeccable service — everything was beyond our expectations.', source: 'TripAdvisor' },
  { name: 'Aditi Joshi', text: 'Came for the cricket screening and stayed for the food. Amazing vibe, quick service even when full, and the Asian platter was truly exceptional.', source: 'Google Review' },
  { name: 'Kabir Singh', text: 'One of Bhopal\'s finest without question. The bar menu is creative, service is prompt, and every cuisine they attempt is executed with genuine skill.', source: 'Dine-in Guest' },
]

function Testimonials() {
  return (
    <section style={{ padding: 'clamp(4rem,8vw,7rem) clamp(1rem,4vw,3.5rem)', background: '#0a0f0a' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <FadeUp><SectionHeader eyebrow="What Our Guests Say" title="Stories from Our Table" /></FadeUp>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(255px,1fr))', gap: '1.4rem' }}>
          {REVIEWS.map((r, i) => (
            <FadeUp key={r.name} delay={i * 0.1}>
              <TestiCard {...r} />
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}

function TestiCard({ name, text, source }) {
  const [hover, setHover] = useState(false)
  return (
    <div style={{ padding: '1.9rem', background: '#0a0f0a', border: `1px solid ${hover ? 'rgba(201,168,76,0.35)' : 'rgba(201,168,76,0.14)'}`, transition: 'border-color 0.3s' }}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
      <div style={{ display: 'flex', gap: 3, marginBottom: '1rem' }}>
        {[...Array(5)].map((_, i) => <svg key={i} width="12" height="12" viewBox="0 0 24 24" fill={GOLD}><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>)}
      </div>
      <p style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: '1.02rem', color: 'rgba(240,235,224,0.78)', lineHeight: 1.7, fontStyle: 'italic', marginBottom: '1.4rem' }}>"{text}"</p>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: '0.8rem', fontWeight: 500, color: CREAM }}>{name}</span>
        <span style={{ fontSize: '0.58rem', letterSpacing: '0.15em', color: 'rgba(201,168,76,0.6)', textTransform: 'uppercase' }}>{source}</span>
      </div>
    </div>
  )
}

/* ── Location ── */
function Location({ setPage }) {
  return (
    <section style={{ padding: 'clamp(4rem,8vw,7rem) clamp(1rem,4vw,3.5rem)', background: '#060906' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: '4rem', alignItems: 'center' }}>
        <FadeUp>
          <div>
            <span style={{ fontSize: '0.62rem', letterSpacing: '0.4em', color: 'rgba(201,168,76,0.78)', textTransform: 'uppercase', display: 'block', marginBottom: '0.9rem' }}>Find Us</span>
            <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 'clamp(1.8rem,4vw,2.9rem)', fontWeight: 600, color: CREAM, marginBottom: '1.4rem' }}>Visit Sherwoods</h2>
            <GoldDivider />
            <div style={{ marginTop: '2.2rem' }}>
              {[
                { label: 'Location', value: 'Plot No.2/110, Canal Road, Bawadiya Kalan,\nGulmohar Colony, Bhopal, MP 462039' },
                { label: 'Reservations', value: '+91 92442 91400', href: 'tel:+919244291400' },
                { label: 'Open Daily', value: '11:00 AM – 11:59 PM' },
              ].map(item => (
                <div key={item.label} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
                  <div style={{ flexShrink: 0, width: 40, height: 40, border: '1px solid rgba(201,168,76,0.28)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke={GOLD} strokeWidth="1.5"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                  </div>
                  <div>
                    <div style={{ fontSize: '0.6rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(201,168,76,0.65)', marginBottom: 3 }}>{item.label}</div>
                    {item.href
                      ? <a href={item.href} style={{ fontSize: '0.88rem', color: 'rgba(240,235,224,0.8)', textDecoration: 'none' }}>{item.value}</a>
                      : <div style={{ fontSize: '0.88rem', color: 'rgba(240,235,224,0.8)', whiteSpace: 'pre-line', lineHeight: 1.55 }}>{item.value}</div>}
                  </div>
                </div>
              ))}
            </div>
            <button onClick={() => setPage('Contact')}
              style={{ marginTop: '0.5rem', fontFamily: "'Outfit',sans-serif", fontSize: '0.76rem', fontWeight: 600, letterSpacing: '0.16em', textTransform: 'uppercase', background: GOLD, color: '#060906', border: 'none', padding: '13px 32px', cursor: 'pointer' }}>
              Reserve Your Table
            </button>
          </div>
        </FadeUp>
        <FadeUp delay={0.2}>
          <div style={{ position: 'relative' }}>
            <div style={{ border: '1px solid rgba(201,168,76,0.2)' }}>
              <iframe
                title="Sherwoods Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3663!2d77.4367184!3d23.1881613!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x397c438e3c19215b%3A0x99ef529b1d65a054!2sSherwoods%20-%20Multi%20Cuisine%20Restaurant%20and%20Bar!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin"
                width="100%" height="360" style={{ border: 0, display: 'block', filter: 'grayscale(.25) invert(.08)' }}
                allowFullScreen loading="lazy" />
            </div>
            {[['top:-10px;left:-10px', 'none none solid solid'], ['top:-10px;right:-10px', 'none solid solid none'], ['bottom:-10px;left:-10px', 'solid none none solid'], ['bottom:-10px;right:-10px', 'solid solid none none']].map((_, i) => (
              <div key={i} style={{ position: 'absolute', width: 22, height: 22, border: `2px solid ${GOLD}`,
                ...(i === 0 ? { top: -10, left: -10, borderRight: 'none', borderBottom: 'none' } :
                   i === 1 ? { top: -10, right: -10, borderLeft: 'none', borderBottom: 'none' } :
                   i === 2 ? { bottom: -10, left: -10, borderRight: 'none', borderTop: 'none' } :
                             { bottom: -10, right: -10, borderLeft: 'none', borderTop: 'none' }) }} />
            ))}
          </div>
        </FadeUp>
      </div>
    </section>
  )
}

/* ── Outline Button ── */
function OutlineBtn({ children, onClick }) {
  const [hover, setHover] = useState(false)
  return (
    <button onClick={onClick}
      style={{ fontFamily: "'Outfit',sans-serif", fontSize: '0.73rem', fontWeight: 600, letterSpacing: '0.16em', textTransform: 'uppercase', background: hover ? GOLD : 'transparent', color: hover ? '#060906' : GOLD, border: `1px solid ${GOLD}`, padding: '11px 28px', cursor: 'pointer', transition: 'all 0.3s' }}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
      {children}
    </button>
  )
}

/* ── Home Page ── */
export default function HomePage({ setPage }) {
  return (
    <>
      <Hero setPage={setPage} />
      <Experience />
      <SignatureDishes setPage={setPage} />
      <EventsHighlight setPage={setPage} />
      <GalleryStrip setPage={setPage} />
      <Testimonials />
      <Location setPage={setPage} />
    </>
  )
}
