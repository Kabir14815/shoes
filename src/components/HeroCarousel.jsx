import { useState } from 'react'
import { shoeImages } from '../data/shoeImages'

const slides = [
  { bg: 'linear-gradient(135deg, #c9b896 0%, #b8a078 100%)', title: 'A VISUAL POP', subtitle: 'WEAR', main: 'COLOR BLOCK SNEAKERS', img: shoeImages.colorBlockSneakers, cta: 'SHOP NOW' },
  { bg: 'linear-gradient(135deg, #5a6b4a 0%, #4a5a3d 100%)', title: 'WE CRUSHED SOMETHING', subtitle: 'RELIVE KNITS RENEW', main: 'made from recycled plastic bottles', img: shoeImages.reliveKnits, cta: 'GET YOURS NOW' },
  { bg: 'linear-gradient(135deg, #4a4a4a 0%, #323232 100%)', title: 'CLASSIC COMFORT', subtitle: 'TIMELESS STYLE', main: 'Premium sneakers for everyday wear', img: shoeImages.darkSneakers, cta: 'EXPLORE' }
]

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0)

  return (
    <div className="hero-carousel">
      <div className="new-sidebar left">N<br/>E<br/>W</div>
      <div className="hero-slides">
        {slides.map((slide, i) => (
          <div
            key={i}
            className={`hero-slide ${i === current ? 'active' : ''}`}
            style={{ background: slide.bg }}
          >
            <div className="hero-content">
              {slide.title && <h2 className="hero-title">{slide.title}</h2>}
              {slide.subtitle && <h3 className="hero-subtitle">{slide.subtitle}</h3>}
              {slide.main && <p className="hero-main">{slide.main}</p>}
              {slide.cta && <button className="hero-cta">{slide.cta}</button>}
            </div>
            <div className="hero-shoe">
              {slide.img ? <img src={slide.img} alt="" /> : null}
            </div>
          </div>
        ))}
      </div>
      <div className="hero-dots">
        <button onClick={() => setCurrent(0)} className={current === 0 ? 'active' : ''}>●</button>
        <button onClick={() => setCurrent(1)} className={current === 1 ? 'active' : ''}>●</button>
        <button onClick={() => setCurrent(2)} className={current === 2 ? 'active' : ''}>●</button>
      </div>
      <div className="new-sidebar right">N<br/>E<br/>W</div>
    </div>
  )
}
