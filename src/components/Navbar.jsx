import { useEffect, useRef, useState } from 'react';
import { APPAREL_VIEWS, PAGES } from '../lib/navigation.js';

export default function Navbar({ view, total, arenaLink }) {
  const active = APPAREL_VIEWS[view] ? 'apparel' : view;
  const [mobileOpen, setMobileOpen] = useState(false);

  const menuButton = useRef(null);
  useEffect(() => {
    if (!mobileOpen) return;
    const desktop = window.matchMedia('(min-width: 960px)');
    const header = menuButton.current.closest('header');
    const measure = () => header.style.setProperty('--menu-top', header.getBoundingClientRect().bottom + 'px');
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(header.previousElementSibling);
    observer.observe(header);
    window.addEventListener('resize', measure);
    const close = () => setMobileOpen(false);
    function dismiss(event) {
      if (event.key === 'Escape') {
        close();
        menuButton.current.focus();
      }
    }
    window.addEventListener('keydown', dismiss);
    window.addEventListener('hashchange', close);
    desktop.addEventListener('change', close);
    return () => {
      window.removeEventListener('keydown', dismiss);
      window.removeEventListener('hashchange', close);
      desktop.removeEventListener('change', close);
      observer.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [mobileOpen]);

  return (
    <>
      <div className="disclaimer-strip">
        <span className="dot" aria-hidden="true" />
        <span><strong>CONCEPT PROTOTYPE:</strong> We carry zero inventory. Vote for your favourite designs to help us decide what to manufacture in India. No real payments.</span>
      </div>
      <header className="site-nav" data-open={mobileOpen}>
        <div className="container nav-inner">
          <a href="#home" className="brand-logo-wrap" aria-label="Odd Frequency Home" onClick={() => setMobileOpen(false)}>
            <span className="brand-wordmark">
              ODD FREQUENCY
              <span className="brand-mark-wave" aria-hidden="true"><span /><span /><span /><span /></span>
            </span>
            <span className="brand-tag">00 // INDEPENDENT LABEL</span>
          </a>
          <button ref={menuButton} className="nav-hamburger" aria-expanded={mobileOpen}
            aria-controls="main-nav" aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileOpen(!mobileOpen)}>
            <span /><span /><span />
          </button>
          {mobileOpen && <div className="menu-shade" onClick={() => setMobileOpen(false)} />}
          <nav id="main-nav" aria-label="Main navigation" onClick={() => setMobileOpen(false)}
            onBlur={event => {
              if (event.relatedTarget !== menuButton.current && !event.currentTarget.contains(event.relatedTarget)) {
                setMobileOpen(false);
              }
            }}>
            <div className="nav-links">
              {Object.entries(PAGES).map(([key, label]) => (
                <a key={key} href={'#' + key} className="nav-link" aria-current={active === key ? 'page' : undefined}>
                  {label}
                </a>
              ))}
            </div>
            <a className="btn-vote-shortcut" href={arenaLink}>
              <span>NEXT DROP</span>
              {total > 0 && <span className="vote-badge" aria-label={total + ' votes cast'}>{total}</span>}
            </a>
          </nav>
        </div>
      </header>
    </>
  );
}
