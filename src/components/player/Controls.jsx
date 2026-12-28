import '../../styles/controls.css';
import { useEffect, useState } from 'react';
import { useAudio } from '../../context/useAudio.js';
import { STATIONS } from '../../data/musicTracks.js';
import PlayIcon from './PlayIcon.jsx';

function time(seconds) {
  return Math.floor(seconds / 60) + ':' + String(Math.floor(seconds % 60)).padStart(2, '0');
}

export function Tuner({ mobile = false }) {
  const { currentStation, setStation } = useAudio();
  return (
    <div className={mobile ? 'sheet-station-pills' : 'deck-freq-strip font-mono'} role="group" aria-label="Radio stations">
      {STATIONS.map(st => (
        <button key={st.id} className={mobile ? 'sheet-station-chip' : 'deck-freq-btn'}
          onClick={() => setStation(st.id)} aria-pressed={currentStation === st} title={st.name}>
          <span className="freq-num">{mobile ? st.frequency : st.frequency.replace(' FM', '')}</span>
          <span className="freq-lbl">{mobile ? st.name : st.id.toUpperCase()}</span>
        </button>
      ))}
    </div>
  );
}

export function ModeButtons({ mobile = false }) {
  const { isLiveSync, tuneLive, crtMode, toggleCrt } = useAudio();
  const style = mobile ? 'sheet-pill-btn' : 'deck-pill-btn';
  return (
    <>
      <button className={style} onClick={tuneLive} aria-pressed={isLiveSync} title="Sync to the station schedule">⚡ SYNC</button>
      <button className={style} onClick={toggleCrt} aria-pressed={crtMode} title="Toggle scanlines">CRT</button>
    </>
  );
}

// Keep progress ticks local so the track list and the rest of the deck don't rerender.
export function Scrubber({ mobile = false }) {
  const { currentTime, duration, seekTo, playerRef, isPlaying } = useAudio();
  const [elapsed, setElapsed] = useState(currentTime);
  useEffect(() => {
    if (!isPlaying) return;
    const tick = () => setElapsed(Math.floor(playerRef.current?.getCurrentTime() ?? currentTime));
    tick();
    const timer = setInterval(tick, 500);
    return () => clearInterval(timer);
  }, [isPlaying, playerRef, currentTime]);
  const position = isPlaying ? elapsed : currentTime;
  const range = (
    <input className={mobile ? 'sheet-progress-track' : 'deck-progress-track'}
      type="range" min="0" max={duration} value={Math.round(position)} aria-label="Track progress slider"
      onChange={event => seekTo(event.target.value)} />
  );
  return mobile ? (
    <div className="sheet-scrubber-box">
      {range}
      <div className="sheet-time-labels font-mono"><span>{time(position)}</span><span>{time(duration)}</span></div>
    </div>
  ) : (
    <div className="deck-scrubber-row font-mono">
      <span className="deck-time">{time(position)}</span>{range}<span className="deck-time">{time(duration)}</span>
    </div>
  );
}

export function Transport({ mobile = false }) {
  const { prevTrack, nextTrack, togglePlay, active, currentStation } = useAudio();
  const style = mobile ? 'sheet-touch-btn' : 'deck-control-icon-btn';
  const size = mobile ? 22 : 14;
  return (
    <>
      <button className={style} onClick={prevTrack} aria-label="Previous track">
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor"><path d="M4 4h3v16H4zM20 4L8 12l12 8z" /></svg>
      </button>
      <button className={mobile ? 'sheet-play-mega-btn' : 'deck-play-main-btn'} onClick={togglePlay}
        aria-label={active ? 'Pause' : 'Play'} style={{ background: currentStation.accent }}>
        <PlayIcon active={active} size={mobile ? 26 : 14} />
      </button>
      <button className={style} onClick={nextTrack} aria-label="Next track">
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor"><path d="M17 4h3v16h-3zM4 4l12 8-12 8z" /></svg>
      </button>
    </>
  );
}

export function Volume({ mobile = false }) {
  const { isMuted, volume, toggleMute, setVolume } = useAudio();
  return (
    <div className={mobile ? 'sheet-volume-row' : 'deck-volume-wrap'}>
      <button className={mobile ? 'sheet-vol-mute-btn' : 'deck-control-icon-btn'}
        onClick={toggleMute} aria-label={isMuted ? 'Unmute' : 'Mute'}>
        <svg width={mobile ? 18 : 14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M11 5L6 9H2v6h4l5 4z" />
          <path d={isMuted ? 'M16 9l6 6m0-6-6 6' : 'M16 8a6 6 0 0 1 0 8M19 5a10 10 0 0 1 0 14'} />
        </svg>
      </button>
      <input type="range" min="0" max="100" value={isMuted ? 0 : volume}
        onChange={event => setVolume(event.target.value)} aria-label="Volume slider"
        className={mobile ? 'sheet-volume-slider' : 'deck-volume-slider'} />
    </div>
  );
}
