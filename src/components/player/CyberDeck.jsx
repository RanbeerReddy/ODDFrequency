import { useAudio } from '../../context/useAudio.js';
import { ModeButtons, Scrubber, Transport, Tuner, Volume } from './Controls.jsx';
import PlayIcon from './PlayIcon.jsx';
import PlayerFrame from './PlayerFrame.jsx';
import Cover from './Cover.jsx';
import VisualizerBars from './VisualizerBars.jsx';

export default function CyberDeck() {
  const {
    currentTrack, currentStation, isPlaying, active, togglePlay, minimize,
    theatreMode, toggleTheatre, visualizerActive, toggleVisualizer
  } = useAudio();
  return (
    <aside className={'cyberdeck-floating' + (theatreMode ? ' theatre-mode' : '')} aria-label="Odd Frequency radio">
      <div className="cyberdeck-header">
        <div className="cyberdeck-header-left">
          <span className="live-dot-pulse" />
          <span className="deck-title font-mono">ODD FREQUENCY // {currentStation.frequency} [{currentStation.badge}]</span>
        </div>
        <div className="cyberdeck-header-actions">
          <ModeButtons />
          <button className="deck-pill-btn" onClick={toggleTheatre} aria-pressed={theatreMode}>THEATRE</button>
          <button className="deck-window-btn" onClick={minimize} aria-label="Pause and minimize radio player">&minus;</button>
        </div>
      </div>
      <Tuner />
      <PlayerFrame />
      <div className="cyberdeck-body">
        <div className="deck-media-wrap">
          <Cover src={currentTrack.cover} alt={currentTrack.title} className="deck-thumb" />
          {visualizerActive && (
            <div className="deck-thumb-visualizer">
              <VisualizerBars isPlaying={isPlaying} barCount={8} accentColor={currentStation.accent} />
            </div>
          )}
          <button className="deck-thumb-play-overlay" onClick={togglePlay} aria-label={active ? 'Pause' : 'Play'}>
            <PlayIcon active={active} size={22} />
          </button>
        </div>
        <div className="deck-content-wrap">
          <div className="deck-meta-info">
            <h4 className="deck-track-title" title={currentTrack.title}>{currentTrack.title}</h4>
            <div className="deck-artist-row">
              <span className="deck-artist-name">{currentTrack.artist}</span>
              <span className="deck-tag-pill" style={{ color: currentStation.accent }}>{currentStation.frequency}</span>
            </div>
          </div>
          <Scrubber />
          <div className="deck-controls-row">
            <Transport />
            <Volume />
            <button className="deck-control-icon-btn" onClick={toggleVisualizer}
              aria-pressed={visualizerActive} aria-label="Toggle audio visualizer">
              <svg width="14" height="14" viewBox="0 0 14 14" stroke="currentColor" strokeWidth="2">
                <path d="M2 5v5m5-8v11m5-9v7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}
