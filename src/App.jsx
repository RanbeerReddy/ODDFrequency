import { lazy, Suspense, useCallback, useEffect, useLayoutEffect, useState } from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import CollectionCards from './components/CollectionCards.jsx';
import ProductGrid from './components/ProductGrid.jsx';
import ProductModal from './components/ProductModal.jsx';
import VoteArena from './components/VoteArena.jsx';
import Manifesto from './components/Manifesto.jsx';
import Newsletter from './components/Newsletter.jsx';
import Footer from './components/Footer.jsx';
import Radio from './components/player/Radio.jsx';
import { PRODUCTS } from './data/products.js';
import { APPAREL_VIEWS, parseRoute } from './lib/navigation.js';
import { useVotes } from './lib/useVotes.js';

const ArtPage = lazy(() => import('./components/ArtPage.jsx'));
const MusicPage = lazy(() => import('./components/MusicPage.jsx'));
const CollectionPage = lazy(() => import('./components/CollectionPage.jsx'));
const featured = PRODUCTS.filter(product => product.isFeatured);

export default function App() {
  const [{ view, arena }, setRoute] = useState(() => parseRoute(location.hash));
  const [selected, setSelected] = useState(null);
  const [notice, setNotice] = useState(null);
  const notify = useCallback(message => setNotice({ message }), []);
  const selectProduct = useCallback((product, openBuy = false) => setSelected({ product, openBuy }), []);
  const votes = useVotes(notify);
  const arenaLink = view === 'home' ? '#next-drop' : `#${view}/next-drop`;

  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(null), 4200);
    return () => clearTimeout(timer);
  }, [notice]);

  useEffect(() => {
    function sync() {
      setSelected(null);
      setRoute(parseRoute(location.hash));
    }
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = APPAREL_VIEWS[view]?.theme || '';
    const target = document.getElementById(arena ? 'next-drop' : 'main-content');
    target.focus({ preventScroll: true });
    if (arena) target.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [view, arena]);

  return (
    <div className="site-wrapper" id={view}>
      <Navbar view={view} total={votes.total} arenaLink={arenaLink} />
      <main id="main-content" tabIndex={-1}>
        <Suspense fallback={<p className="container" role="status">Loading…</p>}>
          {view === 'home' && (
            <>
              <Hero />
              <CollectionCards />
              <section className="container featured">
                <div className="featured-header">
                  <div>
                    <h2>TEES ON ROTATION</h2>
                    <p>Pick a tee for fit, fabric and price.</p>
                  </div>
                  <a href="#apparel">VIEW ALL {PRODUCTS.length} PIECES &rarr;</a>
                </div>
                <ProductGrid products={featured} votes={votes} onSelect={selectProduct} />
              </section>
            </>
          )}
          {APPAREL_VIEWS[view] && (
            <CollectionPage key={view} view={view} votes={votes} onSelect={selectProduct} />
          )}
          {view === 'art' && <ArtPage votes={votes} arenaLink={arenaLink} />}
          {view === 'music' && <MusicPage />}
          {view === 'manifesto' && <Manifesto />}
        </Suspense>
        <VoteArena votes={votes} anchor={arenaLink.slice(1)} />
        {view === 'home' && <Manifesto />}
        <Newsletter />
      </main>
      {selected && (
        <ProductModal
          key={selected.product.id + (selected.openBuy ? '-buy' : '')}
          product={selected.product}
          openBuy={selected.openBuy}
          onClose={() => setSelected(null)}
          vote={votes.propsFor(selected.product.id)}
        />
      )}
      <Radio />
      <Footer arenaLink={arenaLink} />
      <div className="toast-container" role="status">
        {notice && <div className="toast-item">{notice.message}</div>}
      </div>
    </div>
  );
}
