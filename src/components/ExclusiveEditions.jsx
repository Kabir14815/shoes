import { shoeImages } from '../data/shoeImages'

const collections = [
  { name: 'THE RELIVE KNIT RENEW COLLECTION', img: shoeImages.reliveKnit },
  { name: 'THE BEGIN WALK COLLECTION', img: shoeImages.beginWalkCol },
  { name: 'THE LOAFERS COLLECTION', img: shoeImages.loafersCol },
  { name: 'THE SNEAKERS COLLECTION', img: shoeImages.sneakersCol }
]

export default function ExclusiveEditions() {
  return (
    <section className="exclusive-editions">
      <div className="section-content">
        <h2 className="section-title">Our Exclusive Editions</h2>
        <div className="collections-grid">
        {collections.map((col, i) => (
          <div key={i} className="collection-card">
            <h3 className="collection-name">{col.name}</h3>
            <div className="collection-visual">
              <img src={col.img} alt={col.name} />
            </div>
            <button className="view-products">View Products &gt;</button>
          </div>
        ))}
        </div>
      </div>
    </section>
  )
}
