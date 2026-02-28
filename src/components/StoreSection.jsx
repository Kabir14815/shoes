export default function StoreSection() {
  return (
    <section className="store-section">
      <div className="store-image">
        <div className="store-interior">
          <h2>NEEMAN'S</h2>
          <p>The Most <strong>COMFORTABLE</strong> Footwear</p>
          <div className="store-pedestals">
            <span>RECYCLED PLASTICS</span>
            <div className="pedestal-shoe">👟</div>
            <span>MERINO WOOL</span>
          </div>
        </div>
      </div>
      <div className="store-cta">
        <div className="store-icon">🏪</div>
        <h2 className="store-title">Your Comfort Zone is Nearby</h2>
        <p className="store-subtitle">All your favorite styles are ready at a Neeman's store nearby.</p>
        <button className="find-store">Find Nearest Store &gt;</button>
      </div>
    </section>
  )
}
