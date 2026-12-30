import { useCallback, useEffect, useRef, useState } from 'react';
import { AudioContext } from './useAudio.js';
import { DEFAULT_TRACKS, getTracksByStation } from '../data/musicTracks.js';
import { localTracks } from '../data/localTracks.js';
import { stationPosition, shuffleStation, trackLength } from '../utils/radio.js';

function playlist(track) {
  return track.src
    ? localTracks.filter(item => item.stationId === track.stationId)
    : getTracksByStation(track.stationId);
}

const startsExpanded = () => typeof window !== 'undefined' && !window.matchMedia('(max-width: 767px)').matches;

export function AudioProvider({ children }) {
  const [currentTrack, setTrack] = useState(() => shuffleStation(localTracks)[0] ?? shuffleStation(DEFAULT_TRACKS)[0]);
  const [status, setStatus] = useState('loading');
  const [volume, setVolumeState] = useState(55);
  const [isMuted, setMuted] = useState(false);
  const [shuffle, setShuffle] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(trackLength(currentTrack));
  const [crtMode, setCrtMode] = useState(false);
  const [theatreMode, setTheatreMode] = useState(false);
  const [visualizerActive, setVisualizerActive] = useState(true);
  const [isLiveSync, setLiveSync] = useState(false);
  const [expanded, setExpanded] = useState(startsExpanded);
  const [attempt, setAttempt] = useState(1);

  const audioRef = useRef(null);
  const queue = useRef([]);
  const history = useRef([]);
  const failedIds = useRef(new Set());
  const playerRef = useRef(null);

  const currentStation = currentTrack.station;
  const isPlaying = status === 'playing';
  const active = status === 'loading' || isPlaying;

  // Keep local HTML5 audio volume/mute synced
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = volume / 100;
    audio.muted = isMuted;
  }, [volume, isMuted, currentTrack]);

  // Attempt unmuted playback for local audio files
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !active) return;
    let cancelled = false;
    audio.play().catch(error => {
      if (!cancelled) setStatus(error.name === 'NotAllowedError' ? 'blocked' : 'error');
    });
    return () => { cancelled = true; };
  }, [currentTrack, active, attempt]);

  // If the browser blocks unmuted autoplay on initial load, start at full volume on
  // the very first click/tap/keypress anywhere on the page (without muting or prompting).
  useEffect(() => {
    if (status !== 'blocked') return;
    const resume = event => {
      if (event.target?.closest?.('[data-audio-skip-unlock]')) return;
      const targetVolume = volume || 55;
      if (!volume) setVolumeState(targetVolume);
      setStatus('loading');
      if (currentTrack.src && audioRef.current) {
        audioRef.current.muted = isMuted;
        audioRef.current.volume = targetVolume / 100;
        audioRef.current.play().catch(error => {
          setStatus(error.name === 'NotAllowedError' ? 'blocked' : 'error');
        });
      } else if (playerRef.current) {
        if (!isMuted) playerRef.current.unMute?.();
        playerRef.current.setVolume?.(targetVolume);
        playerRef.current.playVideo?.();
      }
    };
    window.addEventListener('pointerdown', resume, { passive: true });
    window.addEventListener('keydown', resume);
    return () => {
      window.removeEventListener('pointerdown', resume);
      window.removeEventListener('keydown', resume);
    };
  }, [currentTrack, status, isMuted, volume]);

  const start = useCallback((track, seconds = 0, synced = false, navigating = false, fromUser = false) => {
    if (!navigating) {
      queue.current = [];
      history.current = [];
    }
    if (!track.src && fromUser) setExpanded(true);
    setLiveSync(synced);
    setStatus('loading');
    setCurrentTime(seconds);
    if (track.src && track === currentTrack && audioRef.current) {
      audioRef.current.currentTime = seconds;
      setAttempt(n => n + 1);
      return;
    }
    if (currentTrack !== track || !playerRef.current || status === 'error') {
      setDuration(trackLength(track));
      setTrack(track);
      setAttempt(n => n + 1);
    } else {
      if (!isMuted) {
        playerRef.current.unMute?.();
        playerRef.current.setVolume?.(volume || 55);
      }
      playerRef.current.seekTo?.(seconds, true);
      playerRef.current.playVideo?.();
    }
  }, [currentTrack, status, isMuted, volume]);

  const pause = useCallback(() => {
    audioRef.current?.pause();
    if (playerRef.current) {
      try {
        setCurrentTime(playerRef.current.getCurrentTime?.() ?? 0);
        playerRef.current.pauseVideo?.();
      } catch {
        // Player may be mid-teardown
      }
    }
    setStatus('paused');
    setLiveSync(false);
  }, []);

  const togglePlay = useCallback(() => {
    if (active) return pause();
    if (currentTrack.src) return setStatus('loading');
    if (playerRef.current && status !== 'error') {
      setStatus('loading');
      if (!isMuted) {
        playerRef.current.unMute?.();
        playerRef.current.setVolume?.(volume || 55);
      }
      if (currentTime && playerRef.current.getPlayerState?.() === 5) {
        playerRef.current.seekTo?.(currentTime, true);
      }
      playerRef.current.playVideo?.();
    } else {
      start(currentTrack, currentTime, false, false, true);
    }
  }, [active, pause, currentTrack, status, isMuted, volume, currentTime, start]);

  const playTrack = useCallback(track => {
    if (track === currentTrack) togglePlay();
    else start(track, 0, false, false, true);
  }, [currentTrack, togglePlay, start]);

  const setStation = useCallback(stationId => {
    const local = localTracks.filter(track => track.stationId === stationId);
    const pool = local.length ? local : getTracksByStation(stationId);
    const ordered = shuffle ? shuffleStation(pool, currentTrack) : pool;
    const track = ordered.find(t => !failedIds.current.has(t.id)) ?? ordered[0];
    if (track) start(track, 0, false, false, true);
  }, [shuffle, currentTrack, start]);

  const pickNext = useCallback((excludeFailed = false) => {
    const list = playlist(currentTrack).filter(t => t !== currentTrack && (!excludeFailed || !failedIds.current.has(t.id)));
    if (list.length) {
      if (!queue.current.length) {
        queue.current = shuffle ? shuffleStation(list) : list;
      }
      let next = queue.current.shift();
      while (next && excludeFailed && failedIds.current.has(next.id)) {
        next = queue.current.shift();
      }
      if (next) return next;
    }
    if (excludeFailed) {
      const anyPlayable = [...localTracks, ...DEFAULT_TRACKS].filter(
        t => t !== currentTrack && !failedIds.current.has(t.id)
      );
      if (anyPlayable.length) return shuffle ? shuffleStation(anyPlayable)[0] : anyPlayable[0];
    }
    return null;
  }, [currentTrack, shuffle]);

  const nextTrack = useCallback((fromUser = true) => {
    const next = pickNext(false) ?? currentTrack;
    history.current = [...history.current.slice(-49), currentTrack];
    start(next, 0, false, true, fromUser);
  }, [pickNext, currentTrack, start]);

  const skipBroken = useCallback(() => {
    failedIds.current.add(currentTrack.id);
    const fallback = pickNext(true);
    if (!fallback) {
      setStatus('error');
      return;
    }
    start(fallback, 0, false, true, false);
  }, [currentTrack, pickNext, start]);

  const seekTo = useCallback(seconds => {
    const position = Math.max(0, Math.min(Number(seconds), duration));
    if (!Number.isFinite(position)) return;
    setCurrentTime(position);
    setLiveSync(false);
    if (audioRef.current) audioRef.current.currentTime = position;
    else playerRef.current?.seekTo?.(position, true);
  }, [duration]);

  const prevTrack = useCallback(() => {
    const previous = history.current.pop();
    if (!previous) return seekTo(0);
    queue.current.unshift(currentTrack);
    start(previous, 0, false, true, true);
  }, [currentTrack, seekTo, start]);

  const syncStation = useCallback((fromUser = false) => {
    const { track, seconds } = stationPosition(currentTrack.stationId);
    start(track, seconds, true, false, fromUser);
  }, [currentTrack.stationId, start]);

  const setVolume = useCallback(val => {
    const level = Math.max(0, Math.min(100, Number(val)));
    setVolumeState(level);
    setMuted(level === 0);
  }, []);

  const toggleMute = useCallback(() => {
    if (!volume) setVolumeState(55);
    setMuted(!isMuted);
  }, [volume, isMuted]);

  // Minimizing never pauses playback — the persistent player stays mounted.
  const minimize = useCallback(() => {
    setExpanded(false);
  }, []);

  return (
    <AudioContext.Provider value={{
      currentTrack, currentStation, isPlaying, active, status, volume,
      isMuted, shuffle, currentTime, duration,
      progressPercent: duration ? Math.min(100, currentTime / duration * 100) : 0,
      crtMode, theatreMode, visualizerActive, isLiveSync, expanded, attempt,
      setStatus, setCurrentTime, setDuration, playerRef,
      playTrack, togglePlay, minimize, expand: () => setExpanded(true),
      nextTrack: () => nextTrack(true),
      prevTrack, skipBroken, seekTo, setVolume, toggleMute, setStation,
      toggleShuffle: () => { queue.current = []; setShuffle(value => !value); },
      tuneLive: () => isLiveSync ? setLiveSync(false) : syncStation(true),
      toggleCrt: () => setCrtMode(value => !value),
      toggleTheatre: () => setTheatreMode(value => !value),
      toggleVisualizer: () => setVisualizerActive(value => !value),
      endTrack: () => isLiveSync ? syncStation(false) : nextTrack(false),
      clearSync: () => setLiveSync(false)
    }}>
      {currentTrack.src && (
        <audio key={currentTrack.id} ref={audioRef} src={currentTrack.src}
          onPlaying={() => setStatus('playing')}
          onLoadedMetadata={event => setDuration(event.currentTarget.duration)}
          onTimeUpdate={event => setCurrentTime(event.currentTarget.currentTime)}
          onEnded={() => nextTrack(false)} onError={skipBroken} />
      )}
      {children}
    </AudioContext.Provider>
  );
}
