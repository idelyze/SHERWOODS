import { useState } from 'react'
import FadeUp from '../components/FadeUp'
import { SectionHeader } from '../components/SectionHeader'
import { GOLD, CREAM } from '../utils'

const MENU_DATA = {
  'North Indian': [
    { name: 'Mutton Rogan Josh', desc: 'Slow-cooked mutton in rich Kashmiri spices, served with buttered naan', price: '₹450' },
    { name: 'Dal Makhani', desc: 'Black lentils slow-cooked overnight in a creamy tomato-butter gravy', price: '₹280' },
    { name: 'Chicken Tikka Masala', desc: 'Tandoor-grilled chicken in a rich cream-tomato sauce', price: '₹380' },
    { name: 'Paneer Shahi Korma', desc: 'Cottage cheese in a royal cashew-cream gravy with saffron', price: '₹320' },
    { name: 'Gosht Biryani', desc: 'Aromatic basmati layered with slow-cooked mutton and fried onions', price: '₹420' },
    { name: 'Sarson da Saag & Makki di Roti', desc: 'Classic Punjabi mustard greens with stone-ground flatbread and butter', price: '₹260' },
  ],
  'Asian': [
    { name: 'Asian Platter (Veg)', desc: 'Dimsums, spring rolls, crispy wontons with house dipping sauces', price: '₹380' },
    { name: 'Chicken Ramen', desc: 'Rich umami broth, soft-boiled egg, noodles, and roasted char siu', price: '₹360' },
    { name: 'Honey Chilli Lotus Stem', desc: 'Crispy lotus stem tossed in a sticky sweet-chilli glaze', price: '₹280' },
    { name: 'Wok-Tossed Hakka Noodles', desc: 'Noodles with seasonal vegetables in house dark soy sauce', price: '₹300' },
    { name: 'Thai Green Curry', desc: 'Aromatic coconut-based green curry with fragrant jasmine rice', price: '₹350' },
    { name: 'Kung Pao Chicken', desc: 'Wok-fried chicken with dried chillies, peanuts, and Sichuan pepper', price: '₹370' },
  ],
  'Italian': [
    { name: 'Truffle Mushroom Pasta', desc: 'Fettuccine in black truffle cream sauce with parmesan shavings', price: '₹420' },
    { name: 'Margherita Pizza', desc: 'Hand-stretched base, San Marzano tomatoes, fresh buffalo mozzarella', price: '₹380' },
    { name: 'Chicken Alfredo', desc: 'Grilled chicken breast in parmesan cream sauce with penne', price: '₹400' },
    { name: 'Penne Arrabbiata', desc: 'Spicy tomato sauce, fresh basil, garlic, extra virgin olive oil', price: '₹320' },
    { name: 'Four Cheese Risotto', desc: 'Arborio rice slow-stirred with mozzarella, parmesan, gorgonzola, brie', price: '₹440' },
  ],
  'Starters': [
    { name: 'Seekh Kebab', desc: 'Minced lamb and herb kebabs from the clay tandoor with mint chutney', price: '₹340' },
    { name: 'Chicken Lollipop', desc: 'Spiced chicken winglets in a fiery chilli-soy glaze', price: '₹320' },
    { name: 'Cheese Chilli Toast', desc: 'Artisan bread with chilli-garlic cheese spread, toasted golden', price: '₹240' },
    { name: 'Crispy Calamari', desc: 'Lightly battered squid rings served with house lemon aioli', price: '₹360' },
    { name: 'Paneer Tikka', desc: 'Tandoor-charred cottage cheese with smoky peppers and green chutney', price: '₹290' },
  ],
  'Mocktails': [
    { name: 'Garden Breeze', desc: 'Cucumber, fresh mint, lime, elderflower, and sparkling water', price: '₹220' },
    { name: 'Virgin Mojito', desc: 'Classic — fresh lime, muddled mint, cane sugar, chilled soda', price: '₹180' },
    { name: 'Mango Tango', desc: 'Alphonso mango, chilli-salt rim, fresh lime, ginger beer', price: '₹200' },
    { name: 'Rose Lychee Sparkle', desc: 'Rose syrup, lychee, ginger ale, and a fresh strawberry garnish', price: '₹220' },
    { name: 'Watermelon Chill', desc: 'Fresh watermelon, basil, lemon, and a dash of aromatic bitters', price: '₹190' },
  ],
  'Desserts': [
    { name: 'Gulab Jamun Cheesecake', desc: 'Fusion creation — baked cheesecake with a warm gulab jamun centre', price: '₹280' },
    { name: 'Tiramisu', desc: 'Espresso-soaked ladyfingers, mascarpone cream, dusted with cocoa', price: '₹320' },
    { name: 'Mango Panna Cotta', desc: 'Silky vanilla panna cotta with Alphonso mango coulis', price: '₹260' },
    { name: 'Warm Chocolate Brownie', desc: 'Dark chocolate brownie with vanilla ice cream and salted caramel', price: '₹280' },
  ],
}

const CATS = Object.keys(MENU_DATA)

function MenuItem({ name, desc, price }) {
  const [hover, setHover] = useState(false)
  return (
    <div style={{ padding: '1.6rem 2rem', background: hover ? '#0d160d' : '#0a0f0a', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', transition: 'background 0.3s', borderBottom: '1px solid rgba(201,168,76,0.07)' }}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
      <div>
        <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: '1.15rem', fontWeight: 600, color: CREAM, marginBottom: '0.35rem' }}>{name}</div>
        <div style={{ fontSize: '0.77rem', color: 'rgba(240,235,224,0.5)', lineHeight: 1.6, fontWeight: 300 }}>{desc}</div>
      </div>
      <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: '1.15rem', fontWeight: 600, color: GOLD, flexShrink: 0 }}>{price}</div>
    </div>
  )
}

export default function MenuPage() {
  const [active, setActive] = useState('North Indian')

  return (
    <div style={{ minHeight: '100vh', background: '#060906', paddingTop: 90 }}>
      <div style={{ padding: '3rem clamp(1rem,4vw,3.5rem) 6rem' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <FadeUp>
            <SectionHeader
              eyebrow="Our Offerings"
              title="The Sherwoods Menu"
              subtitle="A culinary journey spanning continents — crafted with the finest ingredients and served with unmatched warmth."
            />
          </FadeUp>

          {/* Category Tabs */}
          <FadeUp delay={0.1}>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', justifyContent: 'center', marginBottom: '3rem' }}>
              {CATS.map(cat => {
                const isActive = cat === active
                return (
                  <button key={cat} onClick={() => setActive(cat)}
                    style={{ fontFamily: "'Outfit',sans-serif", fontSize: '0.7rem', fontWeight: 500, letterSpacing: '0.14em', textTransform: 'uppercase', background: isActive ? GOLD : 'transparent', color: isActive ? '#060906' : 'rgba(201,168,76,0.7)', border: `1px solid ${isActive ? GOLD : 'rgba(201,168,76,0.3)'}`, padding: '9px 20px', cursor: 'pointer', transition: 'all 0.25s' }}>
                    {cat}
                  </button>
                )
              })}
            </div>
          </FadeUp>

          {/* Menu Items */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(300px,1fr))', background: 'rgba(201,168,76,0.04)', border: '1px solid rgba(201,168,76,0.09)' }}>
            {MENU_DATA[active].map((item, i) => (
              <FadeUp key={item.name} delay={i * 0.07}>
                <MenuItem {...item} />
              </FadeUp>
            ))}
          </div>

          <FadeUp delay={0.3}>
            <p style={{ textAlign: 'center', marginTop: '2rem', fontSize: '0.72rem', color: 'rgba(240,235,224,0.25)', fontStyle: 'italic' }}>
              Prices are indicative. GST applicable. Menu subject to seasonal availability.
            </p>
          </FadeUp>
        </div>
      </div>
    </div>
  )
}
