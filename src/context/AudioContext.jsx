import { useRef, useState } from 'react';
import { AudioContext } from './useAudio.js';
import { DEFAULT_TRACKS, getTracksByStation } from '../data/musicTracks.js';
import { stationPosition, stepTrack, trackLength } from '../utils/radio.js';

export function AudioProvider({ children }) {
  const [currentTrack, setTrack] = useState(DEFAULT_TRACKS[0]);
  const [status, setStatus] = useState('idle');
  const [volume, setVolumeState] = useState(70);
  const [isMuted, setMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(trackLength(currentTrack));
  const [crtMode, setCrtMode] = useState(false);
  const [theatreMode, setTheatreMode] = useState(false);
  const [visualizerActive, setVisualizerActive] = useState(true);
  const [isLiveSync, setLiveSync] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const playerRef = useRef(null);

  const currentStation = currentTrack.station;
  const isPlaying = status === 'playing';
  const active = status === 'loading' || isPlaying;

  function start(track, seconds = 0, synced = false) {
    setExpanded(true);
    setLiveSync(synced);
    setStatus('loading');
    setCurrentTime(seconds);
    if (currentTrack !== track || !playerRef.current || status === 'error') {
      setDuration(trackLength(track));
      setTrack(track);
      setAttempt(n => n + 1);
    } else {
      playerRef.current.seekTo(seconds, true);
      playerRef.current.playVideo();
    }
  }

  function pause() {
    if (playerRef.current) {
      setCurrentTime(playerRef.current.getCurrentTime());
      playerRef.current.pauseVideo();
    }
    setStatus('paused');
    setLiveSync(false);
  }

  function togglePlay() {
    if (active) return pause();
    setExpanded(true);
    if (playerRef.current && status !== 'error') {
      setStatus('loading');
      if (currentTime && playerRef.current.getPlayerState?.() === 5) playerRef.current.seekTo(currentTime, true);
      playerRef.current.playVideo();
    } else {
      start(currentTrack, currentTime);
    }
  }

  function playTrack(track) {
    if (track === currentTrack) togglePlay();
    else start(track);
  }

  function setStation(stationId) {
    const track = getTracksByStation(stationId)[0];
    if (track) start(track);
  }

  function syncStation() {
    const { track, seconds } = stationPosition(currentTrack.stationId);
    start(track, seconds, true);
  }

  function seekTo(seconds) {
    const position = Math.max(0, Math.min(Number(seconds), duration));
    if (!Number.isFinite(position)) return;
    setCurrentTime(position);
    setLiveSync(false);
    playerRef.current?.seekTo(position, true);
  }

  function setVolume(val) {
    const level = Math.max(0, Math.min(100, Number(val)));
    setVolumeState(level);
    setMuted(level === 0);
  }

  function toggleMute() {
    if (!volume) setVolumeState(70);
    setMuted(!isMuted);
  }

  function minimize() {
    if (active) pause();
    setExpanded(false);
  }

  return (
    <AudioContext.Provider value={{
      currentTrack, currentStation, isPlaying, active, status, volume, isMuted, currentTime, duration,
      progressPercent: Math.min(100, currentTime / duration * 100),
      crtMode, theatreMode, visualizerActive, isLiveSync, expanded, attempt,
      setStatus, setCurrentTime, setDuration, playerRef, playTrack, togglePlay, minimize,
      expand: () => setExpanded(true),
      nextTrack: () => start(stepTrack(currentTrack, 1)),
      prevTrack: () => start(stepTrack(currentTrack, -1)),
      seekTo, setVolume, toggleMute, setStation,
      tuneLive: () => isLiveSync ? setLiveSync(false) : syncStation(),
      toggleCrt: () => setCrtMode(value => !value),
      toggleTheatre: () => setTheatreMode(value => !value),
      toggleVisualizer: () => setVisualizerActive(value => !value),
      endTrack: () => start(stepTrack(currentTrack, 1), 0, isLiveSync),
      clearSync: () => setLiveSync(false)
    }}>
      {children}
    </AudioContext.Provider>
  );
}
