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

// Single persistent YouTube player. Always attempts unmuted autoplay with sound.
// Never mutes itself; if a browser blocks unmuted autoplay, AudioContext unlocks
// playback at full volume on the user's first click, tap, or keypress anywhere.
export default function PlayerFrame() {
  const {
    currentTrack, currentTime, status, active, isMuted, volume, attempt, playerRef,
    setStatus, setCurrentTime, setDuration, endTrack, skipBroken, clearSync, togglePlay
  } = useAudio();

  const host = useRef(null);
  const videoId = currentTrack.youtubeId;

  const ready = useEffectEvent(player => {
    playerRef.current = player;
    player.setVolume(volume);
    if (isMuted) player.mute();
    else player.unMute();
    if (active) {
      if (currentTime) player.seekTo(currentTime, true);
      player.playVideo();
    } else {
      player.cueVideoById({ videoId, startSeconds: currentTime });
    }
  });

  const changed = useEffectEvent(code => {
    if (code === 0 && active) {
      endTrack();
    } else if (code === 1) {
      setStatus('playing');
      const length = playerRef.current?.getDuration?.();
      if (length > 0) setDuration(length);
    } else if (code === 2) {
      const time = playerRef.current?.getCurrentTime?.() ?? currentTime;
      setCurrentTime(time);
      setStatus('paused');
      clearSync();
    } else if (code === 3 && active) {
      setStatus('loading');
    }
  });

  const handleError = useEffectEvent(() => {
    skipBroken();
  });

  useEffect(() => {
    if (!attempt || !videoId) return;
    let disposed = false;
    let instance;
    const container = host.current;
    const fail = () => { if (!disposed) setStatus('error'); };
    loadApi().then(YT => {
      if (disposed || !container) return;
      const mount = document.createElement('div');
      container.replaceChildren(mount);
      instance = new YT.Player(mount, {
        videoId,
        width: '100%',
        height: '100%',
        playerVars: {
          origin: location.origin,
          playsinline: 1,
          autoplay: 1,
          rel: 0,
          modestbranding: 1
        },
        events: {
          onReady: event => { if (!disposed) ready(event.target); },
          onStateChange: event => { if (!disposed) changed(event.data); },
          onAutoplayBlocked: () => { if (!disposed) setStatus('blocked'); },
          onError: () => { if (!disposed) handleError(); }
        }
      });
    }).catch(fail);
    return () => {
      disposed = true;
      playerRef.current = null;
      instance?.destroy();
      container?.replaceChildren();
    };
  }, [attempt, videoId, playerRef, setStatus]);

  useEffect(() => {
    const player = playerRef.current;
    if (!player) return;
    try {
      player.setVolume?.(volume);
      if (isMuted) player.mute?.();
      else player.unMute?.();
    } catch {
      // Player not ready yet
    }
  }, [volume, isMuted, playerRef]);

  useEffect(() => {
    if (status !== 'loading') return;
    const timeout = setTimeout(() => {
      const state = playerRef.current?.getPlayerState?.();
      if (state !== 1 && state !== 3) setStatus('error');
    }, 20000);
    return () => clearTimeout(timeout);
  }, [attempt, status, playerRef, setStatus]);

  if (!attempt || !videoId) return null;
  return (
    <div className="radio-media">
      <div ref={host} className="radio-frame" hidden={status === 'error'} />
      {status === 'error' && (
        <div role="status" className="radio-status-msg">
          Player unavailable. <button onClick={togglePlay}>Retry</button>
        </div>
      )}
    </div>
  );
}
