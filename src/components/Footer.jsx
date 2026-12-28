import { isSupabaseConfigured } from '../lib/supabase.js';

const year = new Date().getFullYear();
const links = {
  home: 'Home (Overview)',
  apparel: 'Apparel (Band & Grunge Tees)',
  art: 'Art (Lithographs & Screenprints)',
  music: 'Music (Radio Sound System)',
  manifesto: 'Brand Manifesto'
};

const channels = [
  'Instagram // @oddfrequency.in',
  'Discord // Underground Signal',
  'Spotify // Brand Audio Archive'
];

export default function Footer({ arenaLink }) {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top-grid">
          <div>
            <div className="footer-brand-title">ODD FREQUENCY</div>
            <p className="footer-brand-bio">
              Independent experimental clothing brand for Indian counterculture. Exploring vintage rock and metal tour wear, brat-summer irony, lithographs and underground radio.
            </p>
            <span className="badge-id">CONCEPT PROTOTYPE &bull; ZERO REAL PAYMENTS</span>
          </div>
          <nav className="footer-col-nav" aria-label="Footer">
            <h4>EXPLORATION</h4>
            <ul className="footer-links-list">
              {Object.entries(links).map(([key, label]) => (
                <li key={key}><a href={'#' + key}>{label}</a></li>
              ))}
              <li><a href={arenaLink}>Vote on Next Drop</a></li>
            </ul>
          </nav>
          <div className="footer-col-social">
            <h4>COMMUNITY CHANNELS</h4>
            <ul className="footer-links-list">
              {channels.map(channel => <li key={channel}>{channel} <small>[Coming Soon]</small></li>)}
              <li>Contact // Direct Inquiries <small>[Opening with Drop #01]</small></li>
            </ul>
          </div>
        </div>
        <div className="notice-box">
          <strong>PRE-LAUNCH &amp; PRIVACY</strong>
          <p>Odd Frequency is testing demand for limited-run apparel in India. No payments or sales take place here.</p>
          <p>{isSupabaseConfigured
            ? 'Votes use an anonymous browser identifier. We store votes and submitted waitlist addresses in Supabase. Art likes stay in this browser.'
            : 'Preview votes and art likes stay in this browser. Waitlist registration is closed.'}
            {' '}Cover images, fonts and the radio player may load from external services.</p>
        </div>
        <div className="footer-bottom-bar">
          <span>&copy; {year} ODD FREQUENCY &bull; ALL RIGHTS RESERVED.</span>
          <span>DEMAND-VALIDATION PROTOTYPE &bull; FABRICATED IN INDIA &bull; NO OVERPRODUCTION</span>
        </div>
      </div>
    </footer>
  );
}
