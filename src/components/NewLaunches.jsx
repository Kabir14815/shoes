import { shoeImages } from '../data/shoeImages'

const products = [
  { name: 'Cushers Clogs For Men: Yellow', price: 999, orig: 1999, discount: '50% Off', colors: ['#FFD700', '#1E3A5F', '#000', '#90EE90'], badge: 'New', img: shoeImages.clogsYellow },
  { name: 'Cushers Slides For Men: Pepper Green', price: 949, orig: 1799, discount: '47% Off', colors: ['#20B2AA', '#FFD700', '#9370DB', '#F5DEB3'], badge: 'New', img: shoeImages.slidesPepper },
  { name: 'Begin Walk Anchor: Ivory Brown', price: 3299, orig: 4399, discount: '25% Off', colors: ['#F5F5DC', '#000', '#556B2F'], badge: 'New', img: shoeImages.anchorIvory },
  { name: 'Begin Walk All Day For Men: Ivory Green', price: 3499, orig: null, discount: null, colors: ['#F5F5DC', '#000', '#3D5A2E', '#8B0000'], badge: 'New', img: shoeImages.allDayIvory }
]

export default function NewLaunches() {
  return (
    <section className="new-launches">
      <div className="section-content">
        <div className="section-header">
          <h2 className="section-title">New Launches</h2>
          <div className="nav-arrows">
            <button aria-label="Previous">&#8249;</button>
            <button aria-label="Next">&#8250;</button>
          </div>
        </div>
        <div className="products-grid">
        {products.map((p, idx) => (
          <div key={idx} className="product-card">
            <span className={`product-badge ${p.badge === 'New' ? 'new' : ''}`}>{p.badge}</span>
            <div className="product-image">
              <img src={p.img} alt={p.name} loading="lazy" />
            </div>
            <div className="color-swatches">
              <button className="nav-swatch">&#8249;</button>
              {p.colors.map((c, j) => (
                <span key={j} className="swatch" style={{ background: c }} title={c} />
              ))}
              <button className="nav-swatch">&#8250;</button>
            </div>
            <h4 className="product-name">{p.name}</h4>
            <div className="product-price">
              <span className="current">Rs. {p.price.toLocaleString()}</span>
              {p.orig && <span className="original">Rs. {p.orig.toLocaleString()}</span>}
              {p.discount && <span className="discount">{p.discount}</span>}
            </div>
            <button className="add-to-cart">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" />
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
              </svg>
              Add to Cart
            </button>
          </div>
        ))}
        </div>
      </div>
    </section>
  )
}
