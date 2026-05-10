import { useState } from 'react'
import FadeUp from '../components/FadeUp'
import { SectionHeader } from '../components/SectionHeader'
import { GOLD, CREAM } from '../utils'

const EVENTS = [
  {
    title: "New Year's Eve Gala",
    date: 'December 31',
    time: '8:00 PM Onwards',
    img: 'https://images.unsplash.com/photo-1467810563316-b5476525c0f9?w=900&q=85',
    desc: "Welcome the new year in grand style. An elegant gala evening featuring live music performances, a champagne midnight countdown, and a special curated dinner menu. Dress code: Smart Formal. Limited seats — early reservations strongly advised.",
    features: ['Live Music', 'Champagne Countdown', 'Gala Dinner Menu', 'Limited Seating'],
  },
  {
    title: "Valentine's Candlelight Dinner",
    date: 'February 14',
    time: '7:00 PM – 11:00 PM',
    img: 'https://images.unsplash.com/photo-1518057111178-44a106bad636?w=900&q=85',
    desc: "Celebrate your love story in our enchanting garden setting. Rose petals, candlelight, a curated couples menu, and a complimentary surprise dessert make this an evening you and your partner will treasure forever.",
    features: ["Couple's Menu", 'Garden Seating', 'Rose Décor', 'Surprise Dessert'],
  },
  {
    title: 'Live Cricket Screenings',
    date: 'IPL & World Cup',
    time: 'From 1st Ball',
    img: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=900&q=85',
    desc: "Don't miss a single delivery. Watch every match live on our premium large screens with match-day platters, group seating arrangements, and a vibrant electric atmosphere that makes every wicket feel like a celebration.",
    features: ['Premium Screens', 'Match-day Platters', 'Group Deals', 'Bar Specials'],
  },
  {
    title: 'Private Celebrations',
    date: 'By Appointment',
    time: 'Any Time Slot',
    img: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=900&q=85',
    desc: "From birthdays and anniversaries to corporate soirées and team dinners — our dedicated events team crafts fully personalised experiences. Customised menus, bespoke décor, and a dedicated host from start to finish.",
    features: ['Custom Menu', 'Dedicated Host', 'Décor Setup', 'Private Venue'],
  },
]

function FeatureTag({ label }) {
  return (
    <span style={{ fontSize: '0.62rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: GOLD, border: '1px solid rgba(201,168,76,0.3)', padding: '4px 10px' }}>
      {label}
    </span>
  )
}

function EventRow({ ev, index, setPage }) {
  const [imgHover, setImgHover] = useState(false)
  const [btnHover, setBtnHover] = useState(false)
  const reverse = index % 2 !== 0

  return (
    <FadeUp delay={index * 0.1}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', border: '1px solid rgba(201,168,76,0.14)', background: '#0a0f0a', overflow: 'hidden', transition: 'border-color 0.3s' }}
        onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(201,168,76,0.3)'}
        onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(201,168,76,0.14)'}
      >
        {/* Image */}
        <div style={{ order: reverse ? 2 : 1, minHeight: 300, overflow: 'hidden' }}
          onMouseEnter={() => setImgHover(true)} onMouseLeave={() => setImgHover(false)}>
          <img src={ev.img} alt={ev.title}
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', transition: 'transform 0.6s', transform: imgHover ? 'scale(1.05)' : 'scale(1)' }} loading="lazy" />
        </div>

        {/* Body */}
        <div style={{ order: reverse ? 1 : 2, padding: 'clamp(1.5rem,4vw,2.8rem)', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <span style={{ fontSize: '0.6rem', letterSpacing: '0.3em', color: 'rgba(201,168,76,0.72)', textTransform: 'uppercase', marginBottom: '0.8rem', display: 'block' }}>
            {ev.date} · {ev.time}
          </span>
          <h2 style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 'clamp(1.6rem,3vw,2.2rem)', fontWeight: 600, color: CREAM, margin: '0 0 1rem' }}>
            {ev.title}
          </h2>
          <p style={{ fontSize: '0.84rem', color: 'rgba(240,235,224,0.55)', lineHeight: 1.8, fontWeight: 300, marginBottom: '1.5rem' }}>
            {ev.desc}
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '2rem' }}>
            {ev.features.map(f => <FeatureTag key={f} label={f} />)}
          </div>
          <button onClick={() => setPage('Contact')}
            style={{ alignSelf: 'flex-start', fontFamily: "'Outfit',sans-serif", fontSize: '0.72rem', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', background: btnHover ? 'rgba(201,168,76,0.85)' : GOLD, color: '#060906', border: 'none', padding: '11px 26px', cursor: 'pointer', transition: 'opacity 0.3s' }}
            onMouseEnter={() => setBtnHover(true)} onMouseLeave={() => setBtnHover(false)}>
            Enquire &amp; Book
          </button>
        </div>
      </div>
    </FadeUp>
  )
}

export default function EventsPage({ setPage }) {
  return (
    <div style={{ minHeight: '100vh', background: '#060906', paddingTop: 90 }}>
      <div style={{ padding: '3rem clamp(1rem,4vw,3.5rem) 6rem' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <FadeUp>
            <SectionHeader
              eyebrow="Events & Celebrations"
              title="Make Every Moment Memorable"
              subtitle="Life's greatest moments deserve the finest setting. Let Sherwoods be the backdrop to your story."
            />
          </FadeUp>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {EVENTS.map((ev, i) => <EventRow key={ev.title} ev={ev} index={i} setPage={setPage} />)}
          </div>
        </div>
      </div>
    </div>
  )
}
