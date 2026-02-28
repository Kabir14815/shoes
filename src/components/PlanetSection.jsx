export default function PlanetSection() {
  return (
    <div className="planet-section">
      <div className="planet-icon">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
        </svg>
      </div>
      <h2 className="planet-title">Good for You & Better for the Planet</h2>
      <p className="planet-text">
        We are mindful of what we create and how it shapes the world around us. 
        With a focus on circularity and transparency, we're crafting a future that's better than yesterday.
      </p>
    </div>
  )
}
