import { useEffect, useEffectEvent, useRef } from 'react';
import { useAudio } from '../../context/useAudio.js';

let api;

function loadApi() {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  if (api) return api;
  api = new Promise((resolve, reject) => {
    const script = document.createElement('script');
    const previous = window.onYouTubeIframeAPIReady;
    const timeout = setTimeout(failed, 12000);
    function failed() {
      clearTimeout(timeout);
      window.onYouTubeIframeAPIReady = previous;
      script.remove();
      api = null;
      reject(new Error('Player unavailable'));
    }
    window.onYouTubeIframeAPIReady = () => {
      clearTimeout(timeout);
      resolve(window.YT);
      previous?.();
    };
    script.onerror = failed;
    script.src = 'https://www.youtube.com/iframe_api';
    document.head.append(script);
  });
  return api;
}

// One embedded player per selection. Pause/resume and seeking reuse the same frame.
export default function PlayerFrame() {
  const {
    currentTrack, currentTime, status, active, isMuted, volume, attempt, playerRef,
    setStatus, setCurrentTime, setDuration, endTrack, clearSync, togglePlay
  } = useAudio();
  const host = useRef(null);
  const videoId = currentTrack.youtubeId;
  const ready = useEffectEvent(player => {
    playerRef.current = player;
    player.setVolume(volume);
    if (isMuted) player.mute();
    if (active) {
      if (currentTime) player.seekTo(currentTime, true);
      player.playVideo();
    } else {
      player.cueVideoById({ videoId, startSeconds: currentTime });
    }
  });
  const changed = useEffectEvent(code => {
    if (code === 0 && active) endTrack();
    if (code === 1) setStatus('playing');
    if (code === 2) {
      setCurrentTime(playerRef.current?.getCurrentTime() ?? currentTime);
      setStatus('paused');
      clearSync();
    }
    if (code === 3 && active) setStatus('loading');
  });

  useEffect(() => {
    if (!attempt) return;
    let disposed = false;
    let instance;
    const container = host.current;
    const fail = () => { if (!disposed) setStatus('error'); };
    loadApi().then(YT => {
      if (disposed) return;
      const mount = document.createElement('div');
      container.replaceChildren(mount);
      instance = new YT.Player(mount, {
        videoId,
        width: '100%',
        height: '100%',
        playerVars: { origin: location.origin, playsinline: 1 },
        events: {
          onReady: event => { if (!disposed) ready(event.target); },
          onStateChange: event => { if (!disposed) changed(event.data); },
          onAutoplayBlocked: () => { if (!disposed) setStatus('blocked'); },
          onError: fail
        }
      });
    }).catch(fail);
    return () => {
      disposed = true;
      playerRef.current = null;
      instance?.destroy();
      container.replaceChildren();
    };
  }, [attempt, videoId, playerRef, setStatus]);

  useEffect(() => {
    const player = playerRef.current;
    if (!player) return;
    player.setVolume(volume);
    if (isMuted) player.mute();
    else player.unMute();
  }, [volume, isMuted, playerRef]);

  useEffect(() => {
    if (status !== 'playing') return;
    const length = playerRef.current?.getDuration();
    if (length > 0) setDuration(length);
  }, [playerRef, status, setDuration]);

  useEffect(() => {
    if (status !== 'loading') return;
    const timeout = setTimeout(() => setStatus('error'), 18000);
    return () => clearTimeout(timeout);
  }, [attempt, status, setStatus]);

  if (!attempt) return null;
  return (
    <div className="radio-media">
      <div ref={host} className="radio-frame" hidden={status === 'error'} />
      <div role="status">
        {status === 'loading' && 'Connecting…'}
        {status === 'blocked' && 'Press play in the video to start.'}
        {status === 'error' && <>Player unavailable. <button onClick={togglePlay}>Retry</button> or choose another track.</>}
      </div>
    </div>
  );
}
