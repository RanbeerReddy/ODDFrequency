import { useEffect, useState } from 'react';
import { useAudio } from '../../context/useAudio.js';
import { ModeButtons, Scrubber, Transport, Tuner, Volume } from './Controls.jsx';
import Cover from './Cover.jsx';
import CyberDeck from './CyberDeck.jsx';
import PlayIcon from './PlayIcon.jsx';
import PlayerFrame from './PlayerFrame.jsx';

const smallScreen = window.matchMedia('(max-width: 767px)');

// Single persistent mobile player: expands into a bottom sheet without unmounting PlayerFrame.
function MobileRadio({ expanded, expand, minimize }) {
  const { currentTrack, currentStation, progressPercent, togglePlay, active, attempt } = useAudio();

  useEffect(() => {
    if (!expanded) return;
    const onKey = event => {
      if (event.key === 'Escape') minimize();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [expanded, minimize]);

  return (
    <div
      className={expanded ? 'mobile-sheet-backdrop' : 'mobile-mini-player-bar'}
      role={expanded ? 'dialog' : undefined}
      aria-modal={expanded || undefined}
      aria-label={expanded ? 'Radio controls' : undefined}
      onClick={expanded ? event => { if (event.target === event.currentTarget) minimize(); } : undefined}
    >
      <aside className={expanded ? 'mobile-sheet-drawer' : 'mobile-mini-shell'} aria-label="Radio">
        {!expanded && (
          <>
            <div className="mini-player-progress-line" style={{ width: progressPercent + '%' }} />
            <div className="mini-player-inner">
              <button className="mini-player-text" aria-label="Expand radio player" onClick={expand}>
                <Cover src={currentTrack.cover} alt="" className="mini-player-thumb" />
                <span className="mini-player-label">
                  <span className="mini-player-station font-mono">{currentStation.frequency} // {currentStation.name}</span>
                  <span className="mini-player-title">{currentTrack.title} &bull; <span className="mini-artist">{currentTrack.artist}</span></span>
                </span>
              </button>
              <button className="mini-play-btn" onClick={togglePlay} data-audio-skip-unlock="" aria-label={active ? 'Pause' : 'Play'}>
                <PlayIcon active={active} size={16} />
              </button>
            </div>
          </>
        )}

        {expanded && (
          <>
            <div className="sheet-top-header">
              <div className="sheet-badge-wrap">
                <span className="font-mono sheet-station-badge">{currentStation.name} // {currentStation.frequency}</span>
              </div>
              <div className="sheet-top-buttons">
                <ModeButtons mobile />
                <span className="deck-source-badge font-mono">YOUTUBE</span>
                <button className="sheet-close-btn" onClick={minimize} data-audio-skip-unlock="" aria-label="Close radio sheet">
                  &times;
                </button>
              </div>
            </div>
            <Tuner mobile />
          </>
        )}

        <div className={expanded ? 'sheet-video-slot' : 'radio-keep-alive'}>
          <PlayerFrame />
        </div>

        {expanded && (
          <>
            {(!attempt || currentTrack.src) && (
              <div className="sheet-art-wrap">
                <Cover src={currentTrack.cover} alt={currentTrack.title} className="sheet-album-art" />
              </div>
            )}
            <div className="sheet-track-info">
              <h3 className="sheet-track-title">{currentTrack.title}</h3>
              <p className="sheet-artist-name">{currentTrack.artist} &middot; {currentTrack.src ? 'Radio' : 'YouTube'}</p>
            </div>
            <Scrubber mobile />
            <Transport mobile />
            <Volume mobile />
          </>
        )}
      </aside>
    </div>
  );
}

export default function Radio() {
  const { crtMode, expanded, expand, minimize } = useAudio();
  const [mobile, setMobile] = useState(smallScreen.matches);
  useEffect(() => {
    const resize = event => setMobile(event.matches);
    smallScreen.addEventListener('change', resize);
    return () => smallScreen.removeEventListener('change', resize);
  }, []);

  return (
    <>
      {crtMode && <div className="crt-screen-overlay" aria-hidden="true" />}
      {mobile
        ? <MobileRadio expanded={expanded} expand={expand} minimize={minimize} />
        : <CyberDeck minimized={!expanded} />}
    </>
  );
}
