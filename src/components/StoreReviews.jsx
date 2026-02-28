const reviews = [
  { title: 'Value for money product', text: 'Very well designed and less weight...', author: 'Shiv', product: 'Tread Basics: White' },
  { title: 'Good quality', text: "NEEMAN'S BEST PRODUCT SHOES...", author: 'Kasim Ansari', product: 'Sole Max Slip Ons: Ultra Black' },
  { title: 'Good Quality value for money', text: 'Great product, highly recommend.', author: 'ALOK Sharma', product: 'Dapper Loafers: Black' }
]

const badges = [
  { icon: '👑', value: '24.7K', label: 'REVIEWS' },
  { icon: '🛡', value: '366', label: 'ORDERS' },
  { icon: '✓', value: 'GENUINE', label: 'AUTHENTICITY' },
  { icon: '★', value: 'TOP 1%', label: '' }
]

export default function StoreReviews() {
  return (
    <section className="store-reviews">
      <div className="section-content">
        <h2 className="section-title">Store Reviews</h2>
        <div className="reviews-rating">
          <div className="stars">★★★★★</div>
          <span className="review-count">24,741 reviews</span>
        </div>
        <div className="badges">
          {badges.map((b, i) => (
            <div key={i} className="badge">
            <span className="badge-icon">{b.icon}</span>
            <span className="badge-value">{b.value}</span>
            <span className="badge-label">{b.label}</span>
            </div>
          ))}
        </div>
        <div className="reviews-grid">
          {reviews.map((r, i) => (
            <div key={i} className="review-card">
            <div className="stars">★★★★★</div>
            <h4>{r.title}</h4>
            <p>{r.text}</p>
            <span className="author">{r.author} / {r.product}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
