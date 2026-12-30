import '../styles/music.css';
import { useState } from 'react';
import Cover from './player/Cover.jsx';
import VisualizerBars from './player/VisualizerBars.jsx';
import PlayIcon from './player/PlayIcon.jsx';
import { useAudio } from '../context/useAudio.js';
import { STATIONS, DEFAULT_TRACKS, getTracksByStation } from '../data/musicTracks.js';

const genres = [
  { id: 'all', label: 'ALL FREQUENCIES' },
  ...STATIONS.map(st => ({ id: st.id, label: `${st.genre} (${st.frequency})` }))
];

function Stations() {
  const { currentStation, isPlaying, setStation } = useAudio();
  return (
    <div className="stations-deck-grid">
      {STATIONS.map(st => (
        <article key={st.id} className={'station-deck-card' + (currentStation === st ? ' active' : '')}
          style={{ '--station': st.accent }}>
          <div className="station-card-top">
            <span className="station-freq-badge font-mono">{st.frequency}</span>
            {currentStation === st && isPlaying
              ? <span className="station-transmitting-pill"><span className="mini-pulse-dot" /> TRANSMITTING</span>
              : <span className="station-live-badge font-mono">[{getTracksByStation(st.id).length} TRACKS]</span>}
          </div>
          <h3 className="station-card-name font-headline">{st.name}</h3>
          <p className="station-card-tagline">{st.tagline}</p>
          <button className="btn-station-tune" onClick={() => setStation(st.id)} aria-pressed={currentStation === st}>
            {currentStation === st ? '✓ TUNED TO ' + st.frequency : 'TUNE FREQUENCY →'}
          </button>
        </article>
      ))}
    </div>
  );
}

function Tracks() {
  const { currentTrack, active, isPlaying, playTrack, isLiveSync, tuneLive } = useAudio();
  const [genre, setGenre] = useState('all');
  const [search, setSearch] = useState('');
  const query = search.trim().toLowerCase();
  const filtered = DEFAULT_TRACKS.filter(track =>
    (genre === 'all' || track.stationId === genre) &&
    [track.artist, track.title, track.note].some(text => text.toLowerCase().includes(query))
  );

  return (
    <>
      <div className="music-filter-toolbar">
        <div className="music-genre-chips">
          {genres.map(g => (
            <button key={g.id} className="filter-chip" aria-pressed={g.id === genre} onClick={() => setGenre(g.id)}>
              {g.label}
            </button>
          ))}
        </div>
        <div className="music-search-actions">
          <div className="music-search-box">
            <input type="search" className="music-search-input" placeholder="Search artist or track..."
              aria-label="Search artist or track" value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <button className="btn-tune-broadcast" onClick={tuneLive} aria-pressed={isLiveSync}>
            ⚡ {isLiveSync ? 'SYNCED' : 'SYNC STATION'}
          </button>
        </div>
      </div>
      <div className="music-tracklist-section">
        <div className="tracklist-header-row font-mono" aria-hidden="true">
          <span>#</span><span>TRACK / ARTIST</span><span>FREQUENCY</span>
          <span className="th-genre">STATION</span><span>TIME</span><span>ACTION</span>
        </div>
        {!filtered.length && (
          <p role="status" className="search-empty">
            No matching tracks. <button onClick={() => { setGenre('all'); setSearch(''); }}>Clear filters</button>
          </p>
        )}
        {filtered.map((track, idx) => {
          const current = currentTrack === track;
          const pause = current && active;
          return (
            <button key={track.id} className={'track-table-row' + (current ? ' is-current' : '')}
              aria-label={`${pause ? 'Pause' : 'Play'} ${track.title} by ${track.artist}`}
              onClick={() => playTrack(track)}>
              <span className="track-col-index font-mono">
                {current && isPlaying ? <VisualizerBars isPlaying barCount={4} /> : String(idx + 1).padStart(2, '0')}
              </span>
              <span className="track-col-info">
                <Cover src={track.cover} alt="" className="track-col-thumb" />
                <span className="track-titles-block">
                  <span className="track-row-title font-headline">{track.title}</span>
                  <span className="track-row-artist">{track.artist}</span>
                  <span className="track-row-note font-mono">{track.note}</span>
                </span>
              </span>
              <span className="track-col-station"><span className="badge-id">{track.station.frequency}</span></span>
              <span className="track-col-genre font-mono">{track.station.name}</span>
              <span className="track-col-duration font-mono">{track.duration}</span>
              <span className="btn-track-play"><PlayIcon active={pause} size={12} />{pause ? 'PAUSE' : 'TUNE IN'}</span>
            </button>
          );
        })}
      </div>
    </>
  );
}

function Playlists() {
  const { setStation } = useAudio();
  return (
    <section className="mixtapes-archive-section">
      <h2 className="font-headline mixtapes-title">THE {STATIONS.length} OFFICIAL YOUTUBE RADIO PLAYLISTS</h2>
      <div className="mixtapes-grid">
        {STATIONS.map(st => (
          <article key={st.id} className="mixtape-card">
            <div className="mixtape-cover-wrap">
              <Cover src={st.cover} alt={st.tapeTitle} className="mixtape-img" />
              <span className="badge-id mixtape-badge">{st.frequency}</span>
            </div>
            <div className="mixtape-body">
              <h3 className="mixtape-name font-headline">{st.tapeTitle}</h3>
              <div className="mixtape-tags font-mono">
                {st.tags.map(tag => <span key={tag} className="mixtape-tag-chip">#{tag}</span>)}
              </div>
              <div className="mixtape-meta font-mono">{st.trackCount} TRACKS • {st.duration}</div>
              <div className="mixtape-actions">
                <button className="btn-station-tune" onClick={() => setStation(st.id)}>PLAY ON RADIO</button>
                <a className="badge-id" href={'https://youtube.com/playlist?list=' + st.playlistId}
                  target="_blank" rel="noopener noreferrer" aria-label={'Open ' + st.name + ' on YouTube'}>↗ YT</a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default function MusicPage() {
  const { currentStation, isPlaying, active } = useAudio();
  return (
    <section className="container page">
      <div className="collection-page-header">
        <div className="collection-page-breadcrumbs">ARCHIVE / <span>UNDERGROUND SOUND SYSTEM</span></div>
        <div className="music-hero-title-wrap">
          <h1 className="collection-hero-title">THE SOUND VAULT.</h1>
          <div className="live-broadcast-status-pill font-mono">
            <span className="live-dot-pulse" />
            <span>{isPlaying ? 'PLAYING' : active ? 'CONNECTING' : 'SELECTED'} // {currentStation.frequency} ({currentStation.name})</span>
          </div>
        </div>
        <p className="collection-hero-desc">
          <strong>ODD FREAKQUENCY RADIO &mdash; </strong>
          Explore slowcore, dreampop, romantic darkwave, Florida death metal, noir jazz and bedroom lo-fi.
        </p>
      </div>
      <Stations />
      <Tracks />
      <Playlists />
    </section>
  );
}
