import { useState } from 'react'
import FadeUp from '../components/FadeUp'
import { SectionHeader, GoldDivider } from '../components/SectionHeader'
import { GOLD, CREAM } from '../utils'

const TIMES = ['11:00 AM','12:00 PM','1:00 PM','2:00 PM','3:00 PM','4:00 PM','5:00 PM','6:00 PM','7:00 PM','8:00 PM','9:00 PM','10:00 PM','11:00 PM']
const GUESTS = ['1 Guest','2 Guests','3 Guests','4 Guests','5 Guests','6 Guests','7 Guests','8+ Guests']

const fieldStyle = {
  width: '100%',
  background: 'rgba(255,255,255,0.03)',
  border: '1px solid rgba(201,168,76,0.2)',
  padding: '11px 13px',
  color: CREAM,
  fontFamily: "'Outfit',sans-serif",
  fontSize: '0.87rem',
  outline: 'none',
  marginBottom: '1.2rem',
  display: 'block',
  boxSizing: 'border-box',
}

function Label({ children }) {
  return <label style={{ display: 'block', fontSize: '0.62rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(201,168,76,0.7)', marginBottom: '0.5rem' }}>{children}</label>
}

function ContactInfo() {
  const items = [
    { label: 'Phone', value: '+91 92442 91400', href: 'tel:+919244291400', icon: 'M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.4 2 2 0 0 1 3.59 1h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 8.56a16 16 0 0 0 6.53 6.53l1.02-.93a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z' },
    { label: 'Address', value: 'Plot No.2/110, Canal Road,\nBawadiya Kalan, Gulmohar Colony,\nBhopal, MP 462039', icon: 'M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z M12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6z' },
    { label: 'Hours', value: 'Open Daily · 11:00 AM – 11:59 PM', icon: 'M12 2a10 10 0 1 0 0 20A10 10 0 0 0 12 2zm0 5v5l3 3' },
    { label: 'Instagram', value: '@sherwoods.restaurant', href: 'https://www.instagram.com/sherwoods.restaurant/', icon: 'M16 2H8a6 6 0 0 0-6 6v8a6 6 0 0 0 6 6h8a6 6 0 0 0 6-6V8a6 6 0 0 0-6-6z M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M17.5 6.5h.01' },
  ]

  return (
    <div>
      <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: '1.6rem', fontWeight: 600, color: CREAM, marginBottom: '1rem' }}>
        Or Reach Us Directly
      </h3>
      <div style={{ width: 50, height: 1, background: GOLD, marginBottom: '2rem' }} />
      {items.map(item => (
        <div key={item.label} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
          <div style={{ flexShrink: 0, width: 40, height: 40, border: '1px solid rgba(201,168,76,0.28)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke={GOLD} strokeWidth="1.5"><path d={item.icon}/></svg>
          </div>
          <div>
            <div style={{ fontSize: '0.6rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(201,168,76,0.65)', marginBottom: 3 }}>{item.label}</div>
            {item.href
              ? <a href={item.href} target={item.href.startsWith('http') ? '_blank' : '_self'} rel="noreferrer" style={{ fontSize: '0.88rem', color: 'rgba(240,235,224,0.8)', textDecoration: 'none' }}>{item.value}</a>
              : <div style={{ fontSize: '0.88rem', color: 'rgba(240,235,224,0.8)', whiteSpace: 'pre-line', lineHeight: 1.55 }}>{item.value}</div>}
          </div>
        </div>
      ))}
    </div>
  )
}

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', phone: '', date: '', guests: '2 Guests', time: '7:00 PM', note: '' })
  const [submitted, setSubmitted] = useState(false)
  const [btnHover, setBtnHover] = useState(false)

  const set = (key) => (e) => setForm(p => ({ ...p, [key]: e.target.value }))

  const submit = () => {
    if (!form.name || !form.phone || !form.date) { alert('Please fill in your name, phone number and date.'); return }
    setSubmitted(true)
  }

  return (
    <div style={{ minHeight: '100vh', background: '#060906', paddingTop: 90 }}>
      <div style={{ padding: '3rem clamp(1rem,4vw,3.5rem) 6rem' }}>
        <div style={{ maxWidth: 1000, margin: '0 auto' }}>
          <FadeUp>
            <SectionHeader
              eyebrow="Reservations"
              title="Reserve Your Table"
              subtitle="Secure your spot at Sherwoods. We'll confirm your reservation within 2 hours of receiving it."
            />
          </FadeUp>

          <FadeUp delay={0.2}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: '3rem', alignItems: 'start' }}>

              {/* Form */}
              <div style={{ border: '1px solid rgba(201,168,76,0.16)', padding: '2.4rem', background: '#0a0f0a' }}>
                {!submitted ? (
                  <>
                    <Label>Full Name</Label>
                    <input style={fieldStyle} type="text" placeholder="Your full name" value={form.name} onChange={set('name')} />

                    <Label>Phone Number</Label>
                    <input style={fieldStyle} type="tel" placeholder="+91 98765 43210" value={form.phone} onChange={set('phone')} />

                    <Label>Date</Label>
                    <input style={fieldStyle} type="date" value={form.date} onChange={set('date')} />

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                      <div>
                        <Label>Guests</Label>
                        <select style={{ ...fieldStyle, background: '#0a0f0a', appearance: 'none' }} value={form.guests} onChange={set('guests')}>
                          {GUESTS.map(g => <option key={g}>{g}</option>)}
                        </select>
                      </div>
                      <div>
                        <Label>Time</Label>
                        <select style={{ ...fieldStyle, background: '#0a0f0a', appearance: 'none' }} value={form.time} onChange={set('time')}>
                          {TIMES.map(t => <option key={t}>{t}</option>)}
                        </select>
                      </div>
                    </div>

                    <Label>Special Requests (Optional)</Label>
                    <textarea style={{ ...fieldStyle, resize: 'vertical', minHeight: 80 }} placeholder="Dietary requirements, occasion notes, or special arrangements..." value={form.note} onChange={set('note')} />

                    <button onClick={submit}
                      style={{ width: '100%', fontFamily: "'Outfit',sans-serif", fontSize: '0.76rem', fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', background: btnHover ? 'rgba(201,168,76,0.85)' : GOLD, color: '#060906', border: 'none', padding: 14, cursor: 'pointer', transition: 'opacity 0.3s', marginTop: '0.5rem' }}
                      onMouseEnter={() => setBtnHover(true)} onMouseLeave={() => setBtnHover(false)}>
                      Confirm Reservation
                    </button>
                  </>
                ) : (
                  <div style={{ textAlign: 'center', padding: '1rem 0' }}>
                    <div style={{ width: 60, height: 60, border: `2px solid ${GOLD}`, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
                      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke={GOLD} strokeWidth="1.5"><polyline points="20 6 9 17 4 12"/></svg>
                    </div>
                    <h3 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: '1.9rem', fontWeight: 600, color: CREAM, marginBottom: '1rem' }}>Reservation Received</h3>
                    <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem' }}><GoldDivider /></div>
                    <p style={{ fontSize: '0.85rem', color: 'rgba(240,235,224,0.6)', lineHeight: 1.8, fontWeight: 300, marginBottom: '0.75rem' }}>
                      Thank you, <strong style={{ color: CREAM }}>{form.name}</strong>. Your table for <strong style={{ color: CREAM }}>{form.guests}</strong> on <strong style={{ color: CREAM }}>{form.date}</strong> at <strong style={{ color: CREAM }}>{form.time}</strong> has been noted.
                    </p>
                    <p style={{ fontSize: '0.83rem', color: 'rgba(240,235,224,0.55)', lineHeight: 1.7, marginBottom: '1.8rem' }}>
                      We will confirm via <strong style={{ color: CREAM }}>{form.phone}</strong> shortly. We look forward to welcoming you.
                    </p>
                    <button onClick={() => setSubmitted(false)}
                      style={{ fontFamily: "'Outfit',sans-serif", fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', background: 'transparent', color: GOLD, border: `1px solid ${GOLD}`, padding: '10px 24px', cursor: 'pointer' }}>
                      New Reservation
                    </button>
                  </div>
                )}
              </div>

              {/* Contact info */}
              <ContactInfo />
            </div>
          </FadeUp>
        </div>
      </div>
    </div>
  )
}
