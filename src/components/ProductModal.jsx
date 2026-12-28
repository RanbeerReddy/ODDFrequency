import VoteButton from './VoteButton.jsx';
import Modal from './Modal.jsx';
import WaitlistForm from './WaitlistForm.jsx';

export default function ProductModal({ product, onClose, vote }) {
  return (
    <Modal onClose={onClose} labelledBy="modal-product-title">
      <div className="modal-gallery">
        <img src={product.image} alt={product.name} />
      </div>
      <div className="modal-details">
        <div className="modal-badge-row">
          <span className={`badge-id badge-${product.collectionSlug}`}>{product.id} // {product.collection}</span>
          <span className="modal-fit-tag">{product.fit}</span>
        </div>
        <h2 id="modal-product-title" className="modal-product-title">{product.name}</h2>
        <div className="modal-price-box">
          <div className="modal-price">₹{product.indicativePrice.toLocaleString('en-IN')}</div>
          <p className="modal-price-note">Indicative concept price. Production and sales have not started.</p>
        </div>
        <h3 className="modal-specs-title">Concept</h3>
        <p className="modal-concept-desc">{product.conceptSummary}</p>
        <h3 className="modal-specs-title">Planned specifications</h3>
        <ul className="modal-specs-list">
          {product.fabricSpecs.map(spec => <li key={spec}>{spec}</li>)}
        </ul>
        <div className="modal-actions-wrap">
          <VoteButton className="btn-modal-vote" vote={vote} name={product.name}>VOTE FOR THIS DESIGN</VoteButton>
          {vote.voteError && <p role="alert" className="waitlist-error">{vote.voteError}</p>}
          <div>
            <h3 className="modal-specs-title">Notify me if produced</h3>
            <WaitlistForm productId={product.id} />
          </div>
        </div>
      </div>
    </Modal>
  );
}
