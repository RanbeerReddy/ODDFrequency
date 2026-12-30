export default function Manifesto() {
  return (
    <section className="manifesto-section" aria-labelledby="manifesto-title">
      <div className="container">
        <div className="manifesto-grid">

          <div className="manifesto-aside">
            <span className="manifesto-tag">// BRAND MANIFESTO &bull; 001</span>
            <h2 id="manifesto-title" className="manifesto-big-quote">
              CLOTHES FOR THE BEAUTIFULLY OUT OF SYNC.
            </h2>
            <div style={{ marginTop: '1rem' }}>
              <span className="badge-id">GRAPHIC TEES &bull; UNDERGROUND RADIO &bull; INDIA</span>
            </div>
            <div className="manifesto-actions">
              <a className="btn-outline" href="#void">ENTER THE VOID &rarr;</a>
              <a className="btn-outline" href="#feed">TUNE INTO FEED &rarr;</a>
            </div>
          </div>

          <div className="manifesto-text-block">
            <p>
              <strong>Odd Freakquency</strong> starts with the shirt you keep pulling out of the wash. The one with cracked ink and a band on the front that nobody else at the party knows.
            </p>
            <p>
              <strong>The Void</strong> is for the faded black tees. <strong>The Feed</strong> is for the lime green one you wear the next morning.
            </p>

            <div className="manifesto-pillars">
              <div className="pillar-box">
                <div className="pillar-title">01 / HEAVYWEIGHT FABRICS</div>
                <div className="pillar-desc">
                  240 to 380 GSM combed cottons, engineered specifically for longevity and Indian climate wearability.
                </div>
              </div>
              <div className="pillar-box">
                <div className="pillar-title">02 / COMMUNITY PICKS</div>
                <div className="pillar-desc">
                  Vote for the graphics you want to see featured next.
                </div>
              </div>
              <div className="pillar-box">
                <div className="pillar-title">03 / REAL DUALITY</div>
                <div className="pillar-desc">
                  Dark alternative grunge one day, ironic internet baby tees the next. You don't have to pick one personality.
                </div>
              </div>
              <div className="pillar-box">
                <div className="pillar-title">04 / TEE PRICES</div>
                <div className="pillar-desc">
                  ₹300 to ₹350 across both collections.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
