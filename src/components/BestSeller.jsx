import { shoeImages } from '../data/shoeImages'

const products = [
  { name: 'Knit Gliders : White', price: 1999, orig: 2499, discount: '20% Off', rating: '4.75 (143)', colors: ['#FFF', '#C00', '#556B2F', '#000'], badge: 'Trending', badgeColor: 'green', img: shoeImages.glidersWhite },
  { name: 'Tread Basics : Grey', price: 1049, orig: 3699, discount: '72% Off', rating: '4.73 (554)', colors: ['#9E9E9E', '#E0E0E0', '#000'], badge: 'Best Seller', badgeColor: 'blue', img: shoeImages.treadGrey },
  { name: 'Purewhoosh Breeze : Brown', price: 1499, orig: 2199, discount: '32% Off', rating: '4.77 (137)', colors: ['#8B4513', '#D2691E', '#000', '#CD853F'], badge: 'Best Seller', badgeColor: 'blue', img: shoeImages.purewhooshBrown },
  { name: 'Crossover Brogues : Black', price: 2599, orig: 5199, discount: '50% Off', rating: '4.83 (413)', colors: ['#000', '#3D2914', '#8B4513', '#F5DEB3'], badge: 'Best Seller', badgeColor: 'blue', img: shoeImages.crossoverBlack }
]

export default function BestSeller() {
  return (
    <section className="best-seller">
      <div className="section-content">
        <div className="section-header">
          <h2 className="section-title">Best Seller</h2>
          <div className="nav-arrows">
            <button>&#8249;</button>
            <button>&#8250;</button>
          </div>
        </div>
        <div className="products-grid">
        {products.map((p, idx) => (
          <div key={idx} className="product-card">
            <span className={`product-badge ${p.badgeColor}`}>{p.badge}</span>
            <div className="product-image">
              <img src={p.img} alt={p.name} loading="lazy" />
            </div>
            <div className="product-rating">★ {p.rating}</div>
            <div className="color-swatches">
              <button className="nav-swatch">&#8249;</button>
              {p.colors.map((c, j) => (
                <span key={j} className="swatch" style={{ background: c }} />
              ))}
              <button className="nav-swatch">&#8250;</button>
            </div>
            <h4 className="product-name">{p.name}</h4>
            <div className="product-price">
              <span className="current">Rs. {p.price.toLocaleString()}</span>
              <span className="original">Rs. {p.orig.toLocaleString()}</span>
              <span className="discount">{p.discount}</span>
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
