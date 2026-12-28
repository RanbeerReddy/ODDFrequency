import '../styles/art.css';
import { useState } from 'react';
import Modal from './Modal.jsx';
import VoteButton, { Heart } from './VoteButton.jsx';
import { readIds, saveIds } from '../lib/preview.js';
import { ART_PIECES } from '../data/art.js';

const categories = ['All', ...new Set(ART_PIECES.map(piece => piece.category))];

export default function ArtPage({ votes, arenaLink }) {
  const [category, setCategory] = useState('All');
  const [likes, setLikes] = useState(() => readIds('of_art_likes', ART_PIECES));
  const [selected, setSelected] = useState(null);
  const filtered = ART_PIECES.filter(piece => category === 'All' || piece.category === category);
  const vote = selected && votes.propsFor(selected.productId);

  function like(id) {
    const updated = likes.includes(id) ? likes.filter(item => item !== id) : [...likes, id];
    setLikes(updated);
    saveIds('of_art_likes', updated);
  }

  return (
    <section className="container page">
      <div className="collection-page-header">
        <div className="collection-page-breadcrumbs">ARCHIVE / <span>VISUAL ART &amp; EXHIBITION</span></div>
        <h1 className="collection-hero-title">THE ART ARCHIVE</h1>
        <p className="collection-hero-desc">
          <strong>LITHOGRAPHS &amp; SCREENPRINTS &mdash; </strong>
          Explore tour posters, manga studies and screenprint proofs. Vote for the prints you want to wear.
        </p>
        <div className="filter-bar">
          <div className="filter-group">
            <span className="filter-label">Medium</span>
            {categories.map(cat => (
              <button key={cat} className="filter-chip" aria-pressed={category === cat} onClick={() => setCategory(cat)}>
                {cat}
              </button>
            ))}
          </div>
          <a className="btn-outline" href={arenaLink}>VOTE ON NEXT DROP &rarr;</a>
        </div>
      </div>
      <div className="art-gallery-grid">
        {filtered.map(art => {
          const liked = likes.includes(art.id);
          return (
            <article key={art.id} className="art-card">
              <button className="art-card-img-wrap" onClick={() => setSelected(art)} aria-label={`View ${art.title}`}>
                <span className="art-card-badge-row">
                  <span className="badge-id">{art.id}</span>
                  <span className="badge-id">{art.year}</span>
                </span>
                <img src={art.image} alt={art.title} loading="lazy" />
                <span className="art-zoom-hint">VIEW ARTWORK</span>
              </button>
              <div className="art-card-body">
                <div className="art-card-medium">{art.medium}</div>
                <h3 className="art-card-title">
                  <button onClick={() => setSelected(art)}>{art.title}</button>
                </h3>
                <p className="art-card-desc">{art.description}</p>
                <div className="art-card-footer">
                  <div className="art-tags-row">{art.tags.map(tag => <span key={tag}>#{tag}</span>)}</div>
                  <button className="btn-art-like" onClick={() => like(art.id)}
                    aria-pressed={liked} aria-label={`Like ${art.title}`}>
                    <Heart filled={liked} />
                    {Number(liked)}
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
      {selected && (
        <Modal onClose={() => setSelected(null)} labelledBy="art-dialog-title">
          <div className="modal-gallery"><img src={selected.image} alt={selected.title} /></div>
          <div className="modal-details">
            <span className="badge-id">{selected.id} // {selected.dimensions}</span>
            <h2 id="art-dialog-title" className="modal-product-title">{selected.title}</h2>
            <div className="modal-fit-tag">{selected.artist} &bull; {selected.year}</div>
            <p className="modal-concept-desc">{selected.description}</p>
            <div className="modal-actions-wrap">
              <p>Want to see this artwork on a heavyweight tee in the next production run?</p>
              <VoteButton className="btn-modal-vote" vote={vote} name={selected.title}>
                VOTE TO MANUFACTURE · {selected.productId}
              </VoteButton>
              {vote.voteError && <p role="alert" className="waitlist-error">{vote.voteError}</p>}
            </div>
          </div>
        </Modal>
      )}
    </section>
  );
}
