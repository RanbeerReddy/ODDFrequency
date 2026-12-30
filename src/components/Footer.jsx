import { isSupabaseConfigured } from '../lib/supabase.js';

const year = new Date().getFullYear();
const links = {
  home: 'Home (Overview)',
  apparel: 'Apparel (Band & Grunge Tees)',
  art: 'Art (Lithographs & Screenprints)',
  music: 'Music (Radio Sound System)',
  manifesto: 'Brand Manifesto'
};

export default function Footer({ arenaLink }) {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top-grid">
          <div>
            <div className="footer-brand-title">ODD FREAKQUENCY</div>
            <p className="footer-brand-bio">
              Band tees, baby tees and underground radio. Based in India.
            </p>
            <span className="badge-id">TEES ₹300–₹350</span>
          </div>
          <nav className="footer-col-nav" aria-label="Footer">
            <h4>EXPLORATION</h4>
            <ul className="footer-links-list">
              {Object.entries(links).map(([key, label]) => (
                <li key={key}><a href={'#' + key}>{label}</a></li>
              ))}
              <li><a href={arenaLink}>Community Picks</a></li>
            </ul>
          </nav>
          <div className="footer-col-social">
            <h4>COLLECTIONS</h4>
            <ul className="footer-links-list">
              <li><a href="#void">The Void</a></li>
              <li><a href="#feed">The Feed</a></li>
            </ul>
          </div>
        </div>
        <div className="notice-box">
          <strong>PRIVACY</strong>
          <p>{isSupabaseConfigured
            ? 'Votes use an anonymous browser identifier. We store votes and submitted emails and requested product IDs in Supabase. Art likes stay in this browser.'
            : 'Votes and art likes stay in this browser.'}
            {' '}Cover images, fonts and the radio player may load from external services.</p>
        </div>
        <div className="footer-bottom-bar">
          <span>&copy; {year} ODD FREAKQUENCY &bull; ALL RIGHTS RESERVED.</span>
          <span>THE VOID &bull; THE FEED &bull; RADIO</span>
        </div>
      </div>
    </footer>
  );
}
