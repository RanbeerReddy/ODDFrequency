import { getTracksByStation } from '../data/musicTracks.js';

export function trackLength(track) {
  return track.duration.split(':').reduce((seconds, part) => seconds * 60 + Number(part), 0);
}

// Each station follows the same repeating schedule on every device.
export function stationPosition(stationId, now = Date.now()) {
  const queue = getTracksByStation(stationId);
  const period = queue.reduce((sum, track) => sum + trackLength(track), 0);
  let seconds = Math.floor(now / 1000) % period;
  for (const track of queue) {
    if (seconds < trackLength(track)) return { track, seconds };
    seconds -= trackLength(track);
  }
}

export function shuffleStation(tracks, previous) {
  const queue = [...tracks];
  for (let i = queue.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [queue[i], queue[j]] = [queue[j], queue[i]];
  }
  if (queue.length > 1 && queue[0] === previous) queue.push(queue.shift());
  return queue;
}
