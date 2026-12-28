import { useState } from 'react';
import { PRODUCTS } from '../data/products.js';
import { APPAREL_VIEWS } from '../lib/navigation.js';
import { collectionProducts, sortedProducts } from '../lib/catalogue.js';
import ProductGrid from './ProductGrid.jsx';

const collections = {
  void: {
    title: 'THE VOID', subtitle: 'DARK ALTERNATIVE',
    description: 'Heavyweight tees, underground band graphics and dark fantasy prints.'
  },
  feed: {
    title: 'THE FEED', subtitle: 'POP & INTERNET CULTURE',
    description: 'Ironic graphics, contrast ringers and cropped baby tees.'
  },
  band: {
    title: 'VINTAGE BAND TEES', subtitle: 'CONCERT ARCHIVE // 70s-90s ROCK & METAL',
    description: 'Authentic tour tees inspired by Slipknot, Black Sabbath, Led Zeppelin, Metallica, and Nirvana. Heavyweight mineral stonewash with cracked discharge prints.'
  },
  meme: {
    title: 'POP & MEME AESTHETIC', subtitle: 'BRAT SUMMER // HYPER-IRONY',
    description: 'Iconic Charli brat summer neon minimalist shirts, retro sci-fi parodies, and internet counterculture statement garments.'
  },
  ringer: {
    title: 'RINGER & BABY TEES', subtitle: '90s HERITAGE // CONTRAST TRIMS',
    description: 'Vintage unbleached natural cotton with rich contrast ribbing and cropped baby tee silhouettes for effortless post-punk nostalgia.'
  },
  apparel: {
    title: 'APPAREL COLLECTION', subtitle: 'VINTAGE BAND, GRUNGE & CULT TEES',
    description: 'Explore the complete collection and vote for the pieces you want made in India.'
  }
};

export default function CollectionPage({ view, onSelect, votes }) {
  const [category, setCategory] = useState('All');
  const [sortBy, setSortBy] = useState('featured');
  const { title, subtitle, description } = collections[view];
  const pieces = collectionProducts(PRODUCTS, view);
  const categories = ['All', ...new Set(pieces.map(piece => piece.category))];
  const products = sortedProducts(pieces, category, sortBy, votes.counts);

  return (
    <section className="container page">
      <div className="collection-page-header">
        <div className="collection-page-breadcrumbs">CATALOGUE / <span>{title}</span></div>
        <h1 className="collection-hero-title">{title}</h1>
        <p className="collection-hero-desc"><strong>{subtitle} &mdash; </strong>{description}</p>
        <nav className="collection-switch-tabs" aria-label="Collections">
          {Object.entries(APPAREL_VIEWS).map(([key, { label }]) => (
            <a key={key} href={'#' + key} className={`switch-tab ${view === key ? 'active' : ''}`}
              aria-current={view === key ? 'page' : undefined}>
              {label}{key === 'apparel' && ` (${PRODUCTS.length})`}
            </a>
          ))}
        </nav>
      </div>
      <div className="filter-bar">
        <div className="filter-group">
          <span className="filter-label">Filter</span>
          {categories.map(cat => (
            <button key={cat} className="filter-chip" aria-pressed={category === cat} onClick={() => setCategory(cat)}>
              {cat}
            </button>
          ))}
        </div>
        <label className="filter-group">
          <span className="filter-label">Sort</span>
          <select id="sort-select" className="sort-select" value={sortBy} onChange={e => setSortBy(e.target.value)}>
            <option value="featured">Featured Order</option>
            <option value="voted">Most Voted</option>
            <option value="price-asc">Price · Low to High</option>
            <option value="price-desc">Price · High to Low</option>
          </select>
        </label>
      </div>
      <ProductGrid products={products} votes={votes} onSelect={onSelect} />
    </section>
  );
}
