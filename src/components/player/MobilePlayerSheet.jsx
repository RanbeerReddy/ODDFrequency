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
          <span className="live-dot-pulse" />
          <span className="font-mono sheet-station-badge">{currentStation.frequency} [{currentStation.badge}]</span>
        </div>
        <div className="sheet-top-buttons">
          <ModeButtons mobile />
          <button className="sheet-close-btn" onClick={minimize} aria-label="Pause and close radio sheet">&times;</button>
        </div>
      </div>
      <Tuner mobile />
      <PlayerFrame />
      {!attempt && (
        <div className="sheet-art-wrap">
          <Cover src={currentTrack.cover} alt={currentTrack.title} className="sheet-album-art" />
        </div>
      )}
      <div className="sheet-track-info">
        <h3 className="sheet-track-title">{currentTrack.title}</h3>
        <p className="sheet-artist-name">{currentTrack.artist}</p>
        <div className="sheet-tag-row">
          <span className="badge-id">{currentStation.frequency}</span>
          <span className="badge-id">{currentStation.id}</span>
          <span className="sheet-note-text font-mono">{currentTrack.note}</span>
        </div>
      </div>
      <Scrubber mobile />
      <div className="sheet-controls-grid"><Transport mobile /></div>
      <Volume mobile />
    </>
  );
}
