import { getTracksByStation } from '../data/musicTracks.js';

export function trackLength(track) {
  return track.duration.split(':').reduce((seconds, part) => seconds * 60 + Number(part), 0);
}

export function stepTrack(track, offset) {
  const queue = getTracksByStation(track.stationId);
  const index = queue.findIndex(item => item.id === track.id);
  return queue[(index + offset + queue.length) % queue.length];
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
