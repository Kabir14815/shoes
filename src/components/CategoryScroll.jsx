import { useRef } from 'react'
import { shoeImages } from '../data/shoeImages'

// Refined warm palette: New Launches=soft green, Begin Walk=warm beige, Men=soft blue, Women=soft pink, rest=warm grey
const categories = [
  { name: 'New Launches', color: '#7cb67c', img: shoeImages.newLaunches },
  { name: 'Begin Walk', color: '#ebe6de', img: shoeImages.beginWalk },
  { name: 'Men', color: '#8fc4e8', img: shoeImages.men },
  { name: 'Women', color: '#e2c4d4', img: shoeImages.women },
  { name: 'Sneakers', color: '#f5f3f0', img: shoeImages.sneakers },
  { name: 'Slip Ons', color: '#f2efea', img: shoeImages.slipOns },
  { name: 'Loafers', color: '#f2efea', img: shoeImages.loafers },
  { name: 'Oxfords', color: '#f2efea', img: shoeImages.oxfords },
  { name: 'Slides', color: '#f2efea', img: shoeImages.slides },
  { name: 'Sandals', color: '#f2efea', img: shoeImages.sandals },
  { name: 'Clogs', color: '#f2efea', img: shoeImages.clogs },
  { name: 'Flip Flops', color: '#f2efea', img: shoeImages.flipFlops }
]

export default function CategoryScroll() {
  const scrollRef = useRef(null)

  const scroll = (dir) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: dir * 200, behavior: 'smooth' })
    }
  }

  return (
    <div className="category-scroll">
      <button className="scroll-btn left" onClick={() => scroll(-1)} aria-label="Scroll left">
        <span>&#8249;</span>
      </button>
      <div className="category-list" ref={scrollRef}>
        {categories.map((cat, i) => (
          <a key={i} href="/" className="category-card">
            <div className="category-img" style={{ background: cat.color }}>
              <img src={cat.img} alt={cat.name} />
            </div>
            <span className="category-name">{cat.name}</span>
          </a>
        ))}
      </div>
      <button className="scroll-btn right" onClick={() => scroll(1)} aria-label="Scroll right">
        <span>&#8250;</span>
      </button>
    </div>
  )
}
