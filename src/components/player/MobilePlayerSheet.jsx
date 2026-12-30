import { useAudio } from '../../context/useAudio.js';
import { ModeButtons, Scrubber, Transport, Tuner, Volume } from './Controls.jsx';
import PlayerFrame from './PlayerFrame.jsx';
import Cover from './Cover.jsx';

export default function MobilePlayerSheet() {
  const { currentTrack, currentStation, attempt, minimize } = useAudio();
  return (
    <>
      <div className="sheet-top-header">
        <div className="sheet-badge-wrap">
          <span className="font-mono sheet-station-badge">{currentStation.name} // {currentStation.frequency}</span>
        </div>
        <div className="sheet-top-buttons">
          <ModeButtons mobile />
          <span className="deck-source-badge font-mono">YOUTUBE</span>
          <button
            className="sheet-close-btn"
            onClick={minimize}
            data-audio-skip-unlock=""
            aria-label="Close radio sheet"
          >
            &times;
          </button>
        </div>
      </div>
      <Tuner mobile />
      <PlayerFrame />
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
  );
}
