import WaitlistForm from './WaitlistForm.jsx';

export default function Newsletter() {
  return (
    <section className="first-frequency-section" aria-labelledby="newsletter-heading">
      <div className="container">
        <div className="first-freq-box">
          <span className="first-freq-tag">// ODD FREAKQUENCY &bull; MAILING LIST</span>
          <h2 id="newsletter-heading" className="first-freq-title">
            GET THE NEXT DROP.
          </h2>
          <p className="first-freq-subtitle">
            Get new tees and radio picks in your inbox.
          </p>

          <WaitlistForm />
        </div>
      </div>
    </section>
  );
}
