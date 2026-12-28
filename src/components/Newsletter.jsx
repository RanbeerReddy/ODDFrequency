import WaitlistForm from './WaitlistForm.jsx';

export default function Newsletter() {
  return (
    <section className="first-frequency-section" aria-labelledby="newsletter-heading">
      <div className="container">
        <div className="first-freq-box">
          <span className="first-freq-tag">// FIRST FREQUENCY &bull; LAUNCH INTEREST</span>
          <h2 id="newsletter-heading" className="first-freq-title">
            BE IN THE SIGNAL BEFORE THE DROP.
          </h2>
          <p className="first-freq-subtitle">
            The early access list is for sample testing invitations and updates about the first production run.
          </p>

          <WaitlistForm />
        </div>
      </div>
    </section>
  );
}
