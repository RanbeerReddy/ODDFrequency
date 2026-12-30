import { DROP_CONCEPTS } from '../data/concepts.js';
import { isSupabaseConfigured } from '../lib/supabase.js';
import WaitlistForm from './WaitlistForm.jsx';
import VoteButton from './VoteButton.jsx';

export default function VoteArena({ votes, anchor }) {
  return (
    <section className="drop-arena-section" id="next-drop" tabIndex={-1} aria-labelledby="arena-heading">
      <div className="container" id={anchor === 'next-drop' ? undefined : anchor}>
        <header className="drop-arena-header">
          <div className="arena-tag">DROP #01 // COMMUNITY PICKS</div>
          <h2 id="arena-heading" className="arena-title">PICK YOUR FAVOURITE.</h2>
          <p className="arena-subtitle">
            Vote for your favourite graphic or leave your email for details on a piece.
          </p>
        </header>
        <div className="concepts-arena-grid">
          {DROP_CONCEPTS.map(concept => {
            const vote = votes.propsFor(concept.id);
            return (
              <article key={concept.id} className="concept-battle-card">
                <div className="concept-card-image">
                  <img src={concept.image} alt={concept.name + ' graphic reference'} loading="lazy" />
                </div>
                <div className="concept-reference">GRAPHIC REFERENCE</div>
                <div className="concept-card-meta">
                  <span className={'badge-id badge-' + concept.collectionSlug}>{concept.id}</span>
                  <span>{concept.price ? `₹${concept.price}` : 'ZIP HOODIE'}</span>
                </div>
                <h3 className="concept-card-name">{concept.name}</h3>
                <p className="concept-card-pitch">{concept.conceptPitch}</p>
                <VoteButton className="btn-vote-concept" name={concept.name} vote={vote}>
                  VOTE FOR THIS PIECE
                </VoteButton>
                <WaitlistForm productId={concept.id} />
              </article>
            );
          })}
        </div>
        <p className="notice-box">
          {isSupabaseConfigured
            ? 'Each browser can vote once per piece. Refresh to see the latest community totals.'
            : 'Votes stay in this browser when storage is available.'}
        </p>
      </div>
    </section>
  );
}
