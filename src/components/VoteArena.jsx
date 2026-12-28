import { DROP_CONCEPTS } from '../data/concepts.js';
import { isSupabaseConfigured } from '../lib/supabase.js';
import VoteButton from './VoteButton.jsx';

export default function VoteArena({ votes, anchor }) {
  return (
    <section className="drop-arena-section" id="next-drop" tabIndex={-1} aria-labelledby="arena-heading">
      <div className="container" id={anchor === 'next-drop' ? undefined : anchor}>
        <header className="drop-arena-header">
          <div className="arena-tag">DROP #01 // {isSupabaseConfigured ? 'COMMUNITY VOTES' : 'PRE-LAUNCH PREVIEW'}</div>
          <h2 id="arena-heading" className="arena-title">HELP US MAKE THE NEXT DROP.</h2>
          <p className="arena-subtitle">
            These designs are competing for our first sample run in India. Vote for the piece you want made.
          </p>
        </header>
        <div className="concepts-arena-grid">
          {DROP_CONCEPTS.map(concept => {
            const vote = votes.propsFor(concept.id);
            const percent = Math.min(100, Math.round(vote.voteCount / concept.targetThreshold * 100));
            return (
              <article key={concept.id} className="concept-battle-card">
                <div className="concept-card-image">
                  <img src={concept.image} alt={concept.name + ' graphic reference'} loading="lazy" />
                </div>
                <div className="concept-reference">GRAPHIC REFERENCE</div>
                <div className="concept-card-meta">
                  <span className={'badge-id badge-' + concept.collectionSlug}>{concept.id}</span>
                  <span>{concept.stage}</span>
                </div>
                <h3 className="concept-card-name">{concept.name}</h3>
                <p className="concept-card-pitch">{concept.conceptPitch}</p>
                <div className="concept-progress-bar-wrap">
                  <div className="progress-labels">
                    <span>{vote.voteCount} / {concept.targetThreshold} VOTES</span>
                    <span>{percent}% OF THRESHOLD</span>
                  </div>
                  <div className="progress-track" role="progressbar" aria-label={concept.name} aria-valuenow={percent}>
                    <div className="progress-fill" style={{ width: percent + '%' }} />
                  </div>
                </div>
                <VoteButton className="btn-vote-concept" name={concept.name} vote={vote} showCount={false}>
                  VOTE FOR THIS PIECE
                </VoteButton>
              </article>
            );
          })}
        </div>
        <p className="notice-box">
          {isSupabaseConfigured
            ? 'Each browser can vote once per piece. Refresh to see the latest community totals.'
            : 'Preview votes stay in this browser when storage is available. They do not count towards production.'}
        </p>
      </div>
    </section>
  );
}
