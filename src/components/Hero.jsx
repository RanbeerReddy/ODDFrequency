import { PRODUCTS } from '../data/products.js';

export default function Hero() {
  return (
    <section className="hero-section container" aria-labelledby="hero-title">
      <div className="hero-meta-strip">
        <span>// INDEPENDENT EXPERIMENTAL WEAR &amp; SOUND</span>
        <span>GRAPHIC TEES &bull; ₹300–₹350</span>
        <span>EST. 2026 // INDIA</span>
      </div>
      <h1 id="hero-title" className="hero-headline">FIND YOUR FREAKQUENCY.</h1>
      <p className="hero-subheading">
        <strong>Clothes for the beautifully out of sync.</strong>{' '}
        Faded tour graphics, acid-bright baby tees and a radio for the ride home.
      </p>
      <div className="hero-sub-meta">
        <a className="hero-pill" href="#apparel">APPAREL &bull; Vintage Band &amp; Grunge Tees ({PRODUCTS.length})</a>
        <a className="hero-pill" href="#art">ART &bull; Screenprint &amp; Tour Poster Archive</a>
        <a className="hero-pill" href="#music">MUSIC &bull; 5-Frequency Radio Sound System</a>
        <a className="hero-pill" href="#next-drop">&rarr; Community Picks</a>
      </div>
    </section>
  );
}
