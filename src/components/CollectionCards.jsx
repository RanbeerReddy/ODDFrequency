import { PRODUCTS } from '../data/products.js';

const sections = [
  {
    id: 'apparel', title: 'APPAREL', image: 'slipknot-tee', tag: '01 // WEARABLE TEXTILES',
    count: `${PRODUCTS.length} TEES • ₹300–₹350`,
    description: 'Vintage band tour merch, mineral-wash tees, brat summer minimalism and 90s contrast ringers.',
    details: '240-300 GSM / VINTAGE WASH / SINGLE STITCH', action: 'EXPLORE APPAREL'
  },
  {
    id: 'art', title: 'VISUAL ART', image: 'berserk-tee', tag: '02 // VISUAL ARCHIVE',
    count: 'ARCHIVE SCANS',
    description: 'Screenprint proofs, dark fantasy manga studies, vintage tour posters and graphic experiments.',
    details: 'RAW INK / SCREENPRINT / LITHOGRAPH', action: 'VIEW EXHIBITION'
  },
  {
    id: 'music', title: 'MUSIC SYSTEM', image: 'brat-tee', tag: '03 // BROADCAST',
    count: '5 CHANNELS',
    description: 'Slowcore, romantic darkwave, death metal, late-night noir jazz and bedroom lo-fi.',
    details: 'CURATED PLAYLISTS / RADIO', action: 'TUNE IN'
  }
];

export default function CollectionCards() {
  return (
    <section className="duality-section container" aria-labelledby="duality-heading">
      <div className="duality-intro">
        <div>
          <h2 id="duality-heading" className="duality-title">THREE PILLARS. ONE FREAKQUENCY.</h2>
          <p>Explore the designs, artwork and radio behind Odd Freakquency.</p>
        </div>
        <span className="duality-hint font-mono">[ SELECT PORTAL TO ENTER ]</span>
      </div>
      <div className="three-col-grid">
        {sections.map(section => (
          <a key={section.id} className="collection-card" href={'#' + section.id}>
            <div className="card-image-wrap">
              <span className="card-overlay-tag badge-id">{section.tag}</span>
              <img src={`images/${section.image}.jpg`} alt="" loading="lazy" />
            </div>
            <div className="card-content">
              <div className="card-header-row">
                <h3 className="card-title">{section.title}</h3>
                <span className="card-count">{section.count}</span>
              </div>
              <p className="card-tagline">{section.description}</p>
              <div className="card-footer-row">
                <span className="badge-id">{section.details}</span>
                <span className="card-cta">{section.action} &rarr;</span>
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
