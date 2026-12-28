import { lazy, Suspense, useEffect, useState } from 'react';
import { useAudio } from '../../context/useAudio.js';
import Cover from './Cover.jsx';
import PlayIcon from './PlayIcon.jsx';
import Modal from '../Modal.jsx';

const Deck = lazy(() => import('./CyberDeck.jsx'));
const Sheet = lazy(() => import('./MobilePlayerSheet.jsx'));
const smallScreen = window.matchMedia('(max-width: 767px)');

function MiniPlayer() {
  const { currentTrack, currentStation, progressPercent, togglePlay, expand } = useAudio();
  return (
    <aside className="mobile-mini-player-bar" aria-label="Radio">
      <div className="mini-player-progress-line" style={{ width: progressPercent + '%' }} />
      <div className="mini-player-inner">
        <button className="mini-player-text" aria-label="Expand radio player" onClick={expand}>
          <Cover src={currentTrack.cover} alt="" className="mini-player-thumb" />
          <span className="mini-player-label">
            <span className="mini-player-station font-mono">{currentStation.frequency} // {currentStation.name}</span>
            <span className="mini-player-title">{currentTrack.title} • <span className="mini-artist">{currentTrack.artist}</span></span>
          </span>
        </button>
        <button className="mini-play-btn" onClick={togglePlay} aria-label="Play">
          <PlayIcon size={16} />
        </button>
      </div>
    </aside>
  );
}

function CompactDeck() {
  const { currentStation, currentTrack, togglePlay, expand } = useAudio();
  return (
    <aside className="cyberdeck-minimized" aria-label="Radio">
      <button className="expand-player" onClick={expand} aria-label="Expand radio player">
        <span className="live-dot-pulse" />
        <span className="font-mono">{currentStation.frequency} [{currentStation.badge}]</span>
        <span className="min-track-title">{currentTrack.title}</span>
        <span aria-hidden="true">⌃</span>
      </button>
      <button className="deck-btn-tiny" onClick={togglePlay}>PLAY</button>
    </aside>
  );
}

export default function Radio() {
  const { crtMode, expanded, minimize } = useAudio();
  const [mobile, setMobile] = useState(smallScreen.matches);
  useEffect(() => {
    const resize = event => setMobile(event.matches);
    smallScreen.addEventListener('change', resize);
    return () => smallScreen.removeEventListener('change', resize);
  }, []);

  return (
    <>
      {crtMode && <div className="crt-screen-overlay" aria-hidden="true" />}
      {!expanded ? (mobile ? <MiniPlayer /> : <CompactDeck />) : mobile ? (
        <Modal sheet label="Radio controls" onClose={minimize}>
          <Suspense fallback={<button onClick={minimize}>Close radio</button>}><Sheet /></Suspense>
        </Modal>
      ) : (
        <Suspense fallback={<button className="cyberdeck-minimized" onClick={minimize}>Close radio</button>}>
          <Deck />
        </Suspense>
      )}
    </>
  );
}
