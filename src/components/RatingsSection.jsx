export default function RatingsSection() {
  return (
    <section className="ratings-section">
      <div className="ratings-content">
        <p className="ratings-subtitle">The Ratings Say It All</p>
        <h3 className="ratings-title">Comfort loved and trusted by 4M+ customers</h3>
        <div className="platform-badges">
          <div className="platform-badge">
            <span className="score">4.0</span>
            <span className="platform">Flipkart</span>
          </div>
          <div className="platform-divider" />
          <div className="platform-badge">
            <span className="score">4.2</span>
            <span className="platform">Amazon</span>
          </div>
        </div>
      </div>
    </section>
  )
}
