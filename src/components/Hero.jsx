import { PRODUCTS } from '../data/products.js';

export default function Hero() {
  return (
    <section className="hero-section container" aria-labelledby="hero-title">
      <div className="hero-meta-strip">
        <span>// INDEPENDENT EXPERIMENTAL WEAR &amp; SOUND</span>
        <span>CONCEPT STAGE &bull; DEMAND VALIDATION</span>
        <span>EST. 2026 // INDIA</span>
      </div>
      <h1 id="hero-title" className="hero-headline">FIND YOUR FREQUENCY.</h1>
      <p className="hero-subheading">
        <strong>Clothes for the beautifully out of sync.</strong>{' '}
        Zero inventory. Zero hype-tax. Vintage 90s band tour merch, dark fantasy manga graphics, Charli brat-summer irony, and underground radio soundscapes designed for counterculture youth.
      </p>
      <div className="hero-sub-meta">
        <a className="hero-pill" href="#apparel">APPAREL &bull; Vintage Band &amp; Grunge Tees ({PRODUCTS.length})</a>
        <a className="hero-pill" href="#art">ART &bull; Screenprint &amp; Tour Poster Archive</a>
        <a className="hero-pill" href="#music">MUSIC &bull; 5-Frequency Radio Sound System</a>
        <a className="hero-pill" href="#next-drop">&rarr; Vote on Next Drop Prototype</a>
      </div>
    </section>
  );
}
