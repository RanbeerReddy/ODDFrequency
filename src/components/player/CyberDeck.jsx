import { useAudio } from '../../context/useAudio.js';
import { ModeButtons, Scrubber, Transport, Tuner, Volume } from './Controls.jsx';
import PlayerFrame from './PlayerFrame.jsx';
import Cover from './Cover.jsx';

export default function CyberDeck({ minimized = false }) {
  const {
    currentTrack, currentStation, active, togglePlay, expand, minimize, theatreMode
  } = useAudio();

  return (
    <aside
      className={
        (minimized ? 'cyberdeck-minimized' : 'cyberdeck-floating') +
        (theatreMode && !minimized ? ' theatre-mode' : '')
      }
      aria-label="Odd Freakquency radio"
    >
      {minimized ? (
        <>
          <button className="expand-player" onClick={expand} aria-label="Expand radio player">
            <span className="live-dot-pulse" />
            <span className="font-mono">{currentStation.frequency} [{currentStation.badge}]</span>
            <span className="min-track-title">{currentTrack.title}</span>
            <span aria-hidden="true">⌃</span>
          </button>
          <button className="deck-btn-tiny" onClick={togglePlay} data-audio-skip-unlock="">
            {active ? 'PAUSE' : 'PLAY'}
          </button>
        </>
      ) : null}

      <div className={minimized ? 'cyberdeck-shell is-hidden-keep-alive' : 'cyberdeck-shell'}>
        {/* Brushed chrome top title bar */}
        <div className="cyberdeck-header" hidden={minimized}>
          <div className="cyberdeck-header-left">
            <span className="deck-title font-mono">
              {currentStation.name} // {currentStation.frequency}
            </span>
          </div>
          <div className="cyberdeck-header-actions">
            <ModeButtons />
            <span className="deck-source-badge font-mono">YOUTUBE</span>
            <button
              className="deck-window-btn"
              onClick={minimize}
              data-audio-skip-unlock=""
              aria-label="Minimize radio player"
              title="Minimize"
            >
              &minus;
            </button>
          </div>
        </div>

        {/* Keep PlayerFrame mounted even when minimized so music never stops */}
        <div className="cyberdeck-body">
          <div className="deck-media-wrap">
            {currentTrack.src ? (
              <Cover src={currentTrack.cover} alt={currentTrack.title} className="deck-thumb" />
            ) : (
              <PlayerFrame />
            )}
          </div>

          {!minimized && (
            <div className="deck-content-wrap">
              <div className="deck-meta-info">
                <h4 className="deck-track-title" title={currentTrack.title}>
                  {currentTrack.title}
                </h4>
                <p className="deck-artist-name">
                  {currentTrack.artist} &middot; {currentTrack.src ? 'Radio' : 'YouTube'}
                </p>
              </div>

              <Scrubber />

              <div className="deck-controls-row">
                <Transport />
                <Volume />
              </div>
            </div>
          )}
        </div>

        {!minimized && <Tuner />}
      </div>
    </aside>
  );
}
