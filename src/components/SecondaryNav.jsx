export default function SecondaryNav() {
  return (
    <div className="secondary-nav">
      <div className="nav-inner">
      <div className="secondary-nav-left">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
        <span>Nearby Stores</span>
      </div>
      <div className="secondary-nav-center">
        <span>&lt; 3.2M+ PLASTIC BOTTLES RECYCLED &gt;</span>
      </div>
      <div className="secondary-nav-right">
        <span>Track Order <span className="caret">&#9660;</span></span>
        <span>About <span className="caret">&#9660;</span></span>
        <span>Help <span className="caret">&#9660;</span></span>
      </div>
      </div>
    </div>
  )
}
