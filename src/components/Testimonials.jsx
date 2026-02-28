import { shoeImages } from '../data/shoeImages'

const testimonials = [
  { 
    title: 'Amazing Quality!', 
    quote: '"I absolutely love this product! The quality is amazing and It exceeded my expectations. Highly recommended!"',
    product: { name: 'Begin Walk Breeze : Ivory Brown', rating: '4.77 (60)', img: shoeImages.anchorIvory }
  },
  { 
    title: 'Comfortable shoes with sharp look', 
    quote: '"Ordered loafers from Neeman\'s for the first time, super comfortable and perfect for parties. Wore them to an engagement and would definitely buy again!"',
    product: { name: 'The Charmers : Black', rating: '4.72 (36)', img: shoeImages.crossoverBlack }
  }
]

export default function Testimonials() {
  return (
    <section className="testimonials">
      <div className="section-content">
        <h2 className="section-title">What Our Customers Say</h2>
        <div className="testimonials-grid">
        {testimonials.map((t, idx) => (
          <div key={idx} className="testimonial-card">
            <div className="testimonial-image">
            <img src={`https://picsum.photos/seed/testimonial${idx}/95/125`} alt="Customer" />
          </div>
            <div className="testimonial-content">
              <h4>{t.title}</h4>
              <p>{t.quote}</p>
              <div className="featured-product">
                <span className="featured-tag">Featured Product</span>
                <div className="fp-image">
                <img src={t.product.img} alt={t.product.name} />
              </div>
                <div className="fp-info">
                  <span className="fp-name">{t.product.name}</span>
                  <span className="fp-rating">{t.product.rating}</span>
                </div>
                <span className="fp-arrow">&#8250;</span>
              </div>
            </div>
          </div>
        ))}
        </div>
        <div className="testimonial-nav">
          <button>&#8249;</button>
          <span>—</span>
          <button>&#8250;</button>
        </div>
      </div>
    </section>
  )
}
