import FadeUp from '../components/FadeUp'
import { SectionHeader } from '../components/SectionHeader'
import { useState } from 'react'

const IMAGES = [
  { src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=900&q=85', span: 2 },
  { src: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=600&q=80', span: 1 },
  { src: 'https://images.unsplash.com/photo-1562802378-063ec186a863?w=600&q=80', span: 1 },
  { src: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=600&q=80', span: 1 },
  { src: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=900&q=85', span: 2 },
  { src: 'https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=600&q=80', span: 1 },
  { src: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=600&q=80', span: 1 },
  { src: 'https://images.unsplash.com/photo-1467810563316-b5476525c0f9?w=600&q=80', span: 1 },
  { src: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80', span: 1 },
]

function GalleryItem({ src, span, delay }) {
  const [hover, setHover] = useState(false)
  return (
    <FadeUp delay={delay}>
      <div style={{ gridColumn: `span ${span}`, height: 260, overflow: 'hidden', position: 'relative', border: '1px solid rgba(201,168,76,0.09)', cursor: 'pointer' }}
        onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
        <img
          src={src}
          alt="Gallery"
          loading="lazy"
          onError={(e) => {
            e.currentTarget.src = 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=900&q=85'
          }}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'transform 0.55s',
            transform: hover ? 'scale(1.07)' : 'scale(1)',
            display: 'block'
          }}
        />
        <div style={{ position: 'absolute', inset: 0, background: hover ? 'rgba(6,9,6,0.22)' : 'rgba(6,9,6,0)', transition: 'background 0.4s' }} />
      </div>
    </FadeUp>
  )
}

export default function GalleryPage() {
  return (
    <div style={{ minHeight: '100vh', background: '#060906', paddingTop: 90 }}>
      <div style={{ padding: '3rem clamp(1rem,4vw,3.5rem) 6rem' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <FadeUp>
            <SectionHeader
              eyebrow="The Sherwoods Story"
              title="In Every Frame"
              subtitle="A glimpse into our world — where every moment is crafted to be seen, savoured, and remembered."
            />
          </FadeUp>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '0.7rem' }}>
            {IMAGES.map((img, i) => (
              <GalleryItem key={i} src={img.src} span={img.span} delay={i * 0.05} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
