export default function MainNav() {
  const navItems = ['NEW', 'MEN', 'WOMEN', 'OFFERS']

  return (
    <nav className="main-nav">
      <div className="nav-inner">
      <a href="/" className="logo">NEEMAN'S</a>
      <div className="nav-links">
        {navItems.map(item => (
          <a key={item} href="/" className="nav-link">{item} <span className="caret">&#9660;</span></a>
        ))}
      </div>
      <div className="nav-search">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.35-4.35" />
        </svg>
        <input type="search" placeholder="Search Slip Ons" />
      </div>
      <div className="nav-actions">
        <a href="/account" className="nav-action">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
          </svg>
          <span>ACCOUNT</span>
        </a>
        <a href="/cart" className="nav-action">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="9" cy="21" r="1" />
            <circle cx="20" cy="21" r="1" />
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
          </svg>
          <span>CART</span>
        </a>
      </div>
      </div>
    </nav>
  )
}
