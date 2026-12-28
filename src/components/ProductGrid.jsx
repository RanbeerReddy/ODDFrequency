import VoteButton from './VoteButton.jsx';

export default function ProductGrid({ products, votes, onSelect }) {
  return (
    <div className="product-grid">
      {products.map(product => (
        <article key={product.id} className={`product-card product-card-${product.collectionSlug}`}>
          <div className="product-card-thumb-wrap">
            <button className="product-open" onClick={() => onSelect(product)}
              aria-label={`View details for ${product.name}`} />
            <div className="product-card-badges">
              <span className={`badge-id badge-${product.collectionSlug}`}>{product.id}</span>
              <span className="badge-id">{product.category}</span>
            </div>
            <img src={product.image} alt={product.name} loading="lazy" />
            <VoteButton className="btn-card-vote" vote={votes.propsFor(product.id)} name={product.name}>
              VOTE
            </VoteButton>
          </div>
          <div className="product-card-body">
            <div className="product-meta-row">
              <span>{product.collection}</span>
              <span>{product.tag}</span>
            </div>
            <h3 className="product-name">
              <button onClick={() => onSelect(product)}>{product.name}</button>
            </h3>
            <div className="product-fit">{product.fit}</div>
            <div className="product-price-block">
              <div className="indicative-price">₹{product.indicativePrice.toLocaleString('en-IN')}</div>
              <span className="price-stage-label">[ Indicative Concept Price ]</span>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
