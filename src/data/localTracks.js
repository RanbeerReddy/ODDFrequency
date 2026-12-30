import { STATIONS } from './musicTracks.js';

const files = import.meta.glob('../audio/*/*.{mp3,ogg,m4a,wav}', {
  eager: true, query: '?url', import: 'default'
});

export const localTracks = Object.entries(files).flatMap(([id, src]) => {
  const [, , stationId, file] = id.split('/');
  const station = STATIONS.find(item => item.id === stationId);
  if (!station) return [];
  return [{
    id, src, stationId, station, cover: station.cover, duration: '0:00',
    title: file.replace(/\.[^.]+$/, '').replaceAll('-', ' '), artist: 'Odd Freakquency'
  }];
});
