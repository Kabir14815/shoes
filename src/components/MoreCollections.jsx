import { shoeImages } from '../data/shoeImages'

const moreCollections = [
  { name: 'THE URBAN COLLECTION', bg: 'linear-gradient(135deg, #e8e6e2 0%, #ddd9d2 100%)', img: shoeImages.urban },
  { name: 'THE CUSHERS COLLECTION', bg: 'linear-gradient(135deg, #f0edd8 0%, #e6e3c8 100%)', img: shoeImages.cushers },
  { name: 'THE DRESS COLLECTION', bg: 'linear-gradient(135deg, #d4c4b0 0%, #c4b49a 100%)', img: shoeImages.dress },
  { name: 'THE PUREWHOOSH COLLECTION', bg: 'linear-gradient(135deg, #f5e8e6 0%, #edd8d6 100%)', img: shoeImages.purewhoosh }
]

export default function MoreCollections() {
  return (
    <section className="more-collections">
      <div className="section-content">
        <div className="collections-grid">
        {moreCollections.map((col, i) => (
          <div key={i} className="collection-card" style={{ background: col.bg }}>
            <h3 className="collection-name">{col.name}</h3>
            <div className="collection-visual">
              <img src={col.img} alt={col.name} />
            </div>
            <button className="view-products">View Products &gt;</button>
          </div>
        ))}
        </div>
        <button className="view-all-btn">View All &gt;</button>
      </div>
    </section>
  )
}
