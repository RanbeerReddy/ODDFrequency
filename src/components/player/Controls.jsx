import '../../styles/controls.css';
import { useEffect, useState } from 'react';
import { useAudio } from '../../context/useAudio.js';
import { STATIONS } from '../../data/musicTracks.js';
import PlayIcon from './PlayIcon.jsx';

function formatClock(seconds) {
  const safe = Number.isFinite(seconds) && seconds > 0 ? Math.floor(seconds) : 0;
  return Math.floor(safe / 60) + ':' + String(safe % 60).padStart(2, '0');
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
  const style = mobile ? 'sheet-pill-btn' : 'chrome-micro-btn';
  return (
    <>
      <button className={style} onClick={tuneLive} aria-pressed={isLiveSync} title="Sync to the station schedule">SYNC</button>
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
    const tick = () => setElapsed(Math.floor(playerRef.current?.getCurrentTime?.() ?? currentTime));
    tick();
    const timer = setInterval(tick, 500);
    return () => clearInterval(timer);
  }, [isPlaying, playerRef, currentTime]);

  const position = isPlaying ? elapsed : currentTime;
  const max = Math.max(duration || 1, 1);
  const pct = Math.min(100, Math.max(0, (position / max) * 100));

  const range = (
    <input
      className={mobile ? 'sheet-progress-track chrome-range' : 'deck-progress-track chrome-range'}
      type="range"
      min="0"
      max={max}
      value={Math.min(max, Math.round(position))}
      aria-label="Track progress slider"
      style={{ '--fill': pct + '%' }}
      onChange={event => seekTo(event.target.value)}
    />
  );

  return mobile ? (
    <div className="sheet-scrubber-box">
      {range}
      <div className="sheet-time-labels font-mono">
        <span>{formatClock(position)}</span>
        <span>{formatClock(duration)}</span>
      </div>
    </div>
  ) : (
    <div className="deck-scrubber-row font-mono">
      <span className="deck-time">{formatClock(position)}</span>
      {range}
      <span className="deck-time">{formatClock(duration)}</span>
    </div>
  );
}

export function Transport({ mobile = false }) {
  const { prevTrack, nextTrack, togglePlay, shuffle, toggleShuffle, active } = useAudio();
  const btn = mobile ? 'sheet-touch-btn chrome-btn' : 'chrome-btn';
  const size = mobile ? 18 : 13;

  return (
    <div className={mobile ? 'sheet-controls-grid' : 'chrome-transport'}>
      <button
        className={btn + ' chrome-btn-sm'}
        onClick={toggleShuffle}
        aria-pressed={shuffle}
        aria-label={shuffle ? 'Disable shuffle' : 'Enable shuffle'}
        title={shuffle ? 'Shuffle on' : 'Shuffle off'}
      >
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <polyline points="16 3 21 3 21 8" />
          <line x1="4" y1="20" x2="21" y2="3" />
          <polyline points="21 16 21 21 16 21" />
          <line x1="15" y1="15" x2="21" y2="21" />
          <line x1="4" y1="4" x2="9" y2="9" />
        </svg>
      </button>
      <button className={btn + ' chrome-btn-nav'} onClick={prevTrack} aria-label="Previous track" title="Previous">
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M5 4h2.5v16H5zM19.5 4L8.5 12l11 8z" />
        </svg>
      </button>
      <button
        className={btn + (mobile ? ' sheet-play-mega-btn' : ' chrome-btn-play')}
        onClick={togglePlay}
        data-audio-skip-unlock=""
        aria-label={active ? 'Pause' : 'Play'}
        title={active ? 'Pause' : 'Play'}
      >
        <PlayIcon active={active} size={mobile ? 22 : 16} />
      </button>
      <button className={btn + ' chrome-btn-nav'} onClick={nextTrack} aria-label="Next track" title="Next">
        <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M16.5 4H19v16h-2.5zM4.5 4l11 8-11 8z" />
        </svg>
      </button>
    </div>
  );
}

export function Volume({ mobile = false }) {
  const { isMuted, volume, toggleMute, setVolume } = useAudio();
  const displayVol = isMuted ? 0 : volume;
  return (
    <div className={mobile ? 'sheet-volume-row' : 'deck-volume-wrap'}>
      <button
        className={mobile ? 'sheet-vol-mute-btn' : 'chrome-btn chrome-btn-vol'}
        onClick={toggleMute}
        data-audio-skip-unlock=""
        aria-label={isMuted ? 'Unmute' : 'Mute'}
        title={isMuted ? 'Unmute' : 'Mute'}
      >
        <svg width={mobile ? 17 : 13} height={mobile ? 17 : 13} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M3 9v6h4l5 5V4L7 9H3z" />
          {!isMuted && <path d="M16.5 12A4.5 4.5 0 0 0 14 8v8a4.47 4.47 0 0 0 2.5-4z" />}
          {isMuted && <path d="M16 9l5 6m0-6-5 6" stroke="currentColor" strokeWidth="2.2" fill="none" strokeLinecap="round" />}
        </svg>
      </button>
      <input
        type="range"
        min="0"
        max="100"
        value={displayVol}
        style={{ '--fill': displayVol + '%' }}
        onChange={event => setVolume(event.target.value)}
        aria-label="Volume slider"
        className={mobile ? 'sheet-volume-slider chrome-vol-range' : 'deck-volume-slider chrome-vol-range'}
      />
    </div>
  );
}
