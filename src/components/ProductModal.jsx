import { useEffect, useRef, useState } from 'react';
import VoteButton from './VoteButton.jsx';
import Modal from './Modal.jsx';
import WaitlistForm from './WaitlistForm.jsx';

export default function ProductModal({ product, openBuy = false, onClose, vote }) {
  const [showBuyForm, setShowBuyForm] = useState(openBuy);
  const emailRef = useRef(null);

  useEffect(() => {
    if (showBuyForm) {
      emailRef.current?.focus({ preventScroll: false });
    }
  }, [showBuyForm]);

  function handleBuyClick() {
    setShowBuyForm(true);
    setTimeout(() => emailRef.current?.focus({ preventScroll: false }), 20);
  }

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
          <div className="modal-price">₹{product.price.toLocaleString('en-IN')}</div>
          <p className="modal-price-note">Limited run. Sizing &amp; order details sent by email.</p>
        </div>

        <h3 className="modal-specs-title">The print</h3>
        <p className="modal-concept-desc">{product.description}</p>

        <h3 className="modal-specs-title">Fit &amp; fabric</h3>
        <ul className="modal-specs-list">
          {product.fabricSpecs.map(spec => <li key={spec}>{spec}</li>)}
        </ul>

        <div className="modal-actions-wrap">
          {showBuyForm && (
            <div className="modal-buy-panel">
              <p className="modal-buy-prompt">
                Enter your email below and submit — we’ll send sizing &amp; order details.
              </p>
              <WaitlistForm productId={product.id} inputRef={emailRef} />
            </div>
          )}

          <div className="modal-action-row">
            <button type="button" className="btn-modal-buy" onClick={handleBuyClick}>
              {showBuyForm ? 'ENTER EMAIL ABOVE TO BUY' : 'BUY'}
            </button>
            <VoteButton
              className="btn-modal-vote-compact"
              vote={vote}
              name={product.name}
              compact
            />
          </div>
          {vote.voteError && <p role="alert" className="waitlist-error">{vote.voteError}</p>}
        </div>
      </div>
    </Modal>
  );
}
