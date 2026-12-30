export const STATIONS = [
  {
    id: "void",
    name: "ODD FREAKQUENCY #01",
    frequency: "98.4 FM",
    genre: "SLOWCORE & DREAMPOP",
    tagline: "Cigarettes After Sex / Summer Salt / King Krule / Slowcore & Dreampop",
    accent: "#a855f7",
    badge: "THE VOID",
    playlistId: "PLX3pJ_cUqMmg",
    tapeTitle: "ODD FREAKQUENCY #01 // DREAMPOP & SLOWCORE",
    trackCount: 19,
    duration: "74m",
    tags: ["Dreampop", "Slowcore", "Ambient"],
    cover: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "goth",
    name: "ROMANTIC GOTH",
    frequency: "89.1 FM",
    genre: "ROMANTIC GOTH",
    tagline: "London After Midnight / Type O Negative / The Cure / Darkwave",
    accent: "#c084fc",
    badge: "GOTH",
    playlistId: "PLgEpjxqlzb6k8wLBYqYcTspMth9XrnKHh",
    tapeTitle: "ROMANTIC GOTH // DARKWAVE VAULT",
    trackCount: 22,
    duration: "98m",
    tags: ["Romantic Goth", "Darkwave", "Post-Punk"],
    cover: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "metal",
    name: "DEATH METAL 101",
    frequency: "66.6 FM",
    genre: "DEATH METAL 101",
    tagline: "Death / Master / Autopsy / Obituary / Sepultura / Sludge & Metal",
    accent: "#ef4444",
    badge: "METAL",
    playlistId: "PLXH3ukits4dlWBzLuK2DBHTRQBR1D49tB",
    tapeTitle: "DEATH METAL 101 // BLOODLINE HEAVY",
    trackCount: 100,
    duration: "410m",
    tags: ["Death Metal", "Autopsy", "Obituary"],
    cover: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "jazz",
    name: "DARK JAZZ NOIR",
    frequency: "101.5 FM",
    genre: "DARK JAZZ NOIR",
    tagline: "In The Mood For Love / Jeff Beck / Taxi Driver / Chet Baker / 3AM Blues",
    accent: "#38bdf8",
    badge: "NOIR",
    playlistId: "PLNUi9O2rRUM8",
    tapeTitle: "DARK JAZZ NOIR // 3AM TRANSMISSIONS",
    trackCount: 15,
    duration: "65m",
    tags: ["Cinema Noir", "Chet Baker", "Wong Kar-wai"],
    cover: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "mac",
    name: "MAC & CHEESE",
    frequency: "104.2 FM",
    genre: "MAC & CHEESE INDIE",
    tagline: "Good Morning / Mac DeMarco / Demos / Bedroom Pop & Slacker Indie",
    accent: "#d4ff00",
    badge: "THE FEED",
    playlistId: "PLQIVduBNTwdE",
    tapeTitle: "MAC & CHEESE // BEDROOM SLACKER",
    trackCount: 26,
    duration: "82m",
    tags: ["Mac DeMarco", "Lo-Fi", "Good Morning"],
    cover: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=400&q=80"
  }
];

// The station catalogue is separate from the full external playlist.
const tracks = [
  {
    id: "of01-01", stationId: "void", youtubeId: "Pvv-hrcIgCI", duration: "4:28",
    title: "Crush", artist: "Cigarettes After Sex",
    note: "Ambient Pop / Dreampop Noir Anthem"
  },
  {
    id: "of01-02", stationId: "void", youtubeId: "Edj3jWVagBU", duration: "3:38",
    title: "One Last Time", artist: "Summer Salt",
    note: "Bossa Nova Slacker Surf / Melancholy Drift"
  },
  {
    id: "of01-03", stationId: "void", youtubeId: "zv8fu8NhCTQ", duration: "4:47",
    title: "Lucky Love", artist: "Michael Seyer",
    note: "Bedroom Soul / Lo-Fi Warmth"
  },
  {
    id: "of01-04", stationId: "void", youtubeId: "5oNqaRLDOi0", duration: "4:12",
    title: "Fire Flower", artist: "Summer Salt",
    note: "Indie Surf / Velvet Harmonies"
  },
  {
    id: "of01-05", stationId: "void", youtubeId: "TObYoD2pGb0", duration: "4:42",
    title: "Out Getting Ribs (Live)", artist: "King Krule",
    note: "Raw Post-Punk / Telecaster Reverb"
  },
  {
    id: "goth-01", stationId: "goth", youtubeId: "egLAkA4HrXU", duration: "6:14",
    title: "Sacrifice", artist: "London After Midnight",
    note: "Gothic Rock / Darkwave Masterpiece"
  },
  {
    id: "goth-02", stationId: "goth", youtubeId: "ujsUCqe-QIk", duration: "5:26",
    title: "Be My Druidess", artist: "Type O Negative",
    note: "Gothic Metal / Deep Bass Drone"
  },
  {
    id: "goth-03", stationId: "goth", youtubeId: "QNkH1FXstFM", duration: "3:48",
    title: "Scarlet Rose", artist: "Emotional Gothic Music",
    note: "Neoclassical Darkwave / Orchestral Reverb"
  },
  {
    id: "goth-04", stationId: "goth", youtubeId: "gIn8L4er1kk", duration: "4:30",
    title: "Remember", artist: "Love Like Blood",
    note: "Classic German Goth Rock / Sisters of Mercy Vibe"
  },
  {
    id: "goth-05", stationId: "goth", youtubeId: "hXCKLJGLENs", duration: "3:29",
    title: "Lovesong", artist: "The Cure",
    note: "1989 Disintegration / Post-Punk Romantic Anthem"
  },
  {
    id: "metal-01", stationId: "metal", youtubeId: "NUvEDs6Cmqc", duration: "4:32",
    title: "Baptized in Blood", artist: "Death",
    note: "Chuck Schuldiner / 1987 Scream Bloody Gore"
  },
  {
    id: "metal-02", stationId: "metal", youtubeId: "LvTwEXUW7K4", duration: "3:03",
    title: "Funeral Bitch", artist: "Master",
    note: "Old-School Death Metal / Early Chicago Raw Assault"
  },
  {
    id: "metal-03", stationId: "metal", youtubeId: "24_BYwfqV4A", duration: "3:40",
    title: "Charred Remains", artist: "Autopsy",
    note: "1989 Severed Survival / Death-Doom Heavyweight"
  },
  {
    id: "metal-04", stationId: "metal", youtubeId: "S19iiygsrto", duration: "3:38",
    title: "Slowly We Rot", artist: "Obituary",
    note: "Florida Death Metal Classic / John Tardy Growls"
  },
  {
    id: "metal-05", stationId: "metal", youtubeId: "u8aXJPGsno8", duration: "3:21",
    title: "Troops of Doom", artist: "Sepultura",
    note: "1986 Morbid Visions / Raw Thrash-Death Pioneer"
  },
  {
    id: "jazz-01", stationId: "jazz", youtubeId: "f1w4qnfux-o", duration: "2:30",
    title: "Yumeji's Theme (In The Mood For Love)", artist: "Shigeru Umebayashi",
    note: "Wong Kar-wai Masterpiece / Cinematic Cello Waltz"
  },
  {
    id: "jazz-02", stationId: "jazz", youtubeId: "xiOPvOBd8IA", duration: "5:42",
    title: "Cause We've Ended as Lovers", artist: "Jeff Beck",
    note: "Stevie Wonder Tribute / Electric Blues Noir"
  },
  {
    id: "jazz-03", stationId: "jazz", youtubeId: "cmDgfzpKw5w", duration: "2:57",
    title: "I Still Can't Sleep (Taxi Driver OST)", artist: "Bernard Herrmann",
    note: "Midnight Manhattan Saxophone / Neo-Noir Solitude"
  },
  {
    id: "jazz-04", stationId: "jazz", youtubeId: "z4PKzz81m5c", duration: "3:15",
    title: "Almost Blue", artist: "Chet Baker",
    note: "Heartbreaking Velvet Trumpet & Whispered Vocals"
  },
  {
    id: "jazz-05", stationId: "jazz", youtubeId: "81BvLZYtHZM", duration: "7:12",
    title: "I'm a Fool To Want You (Live in Paris)", artist: "Chet Baker",
    note: "Smoky Late-Night Paris Jazz Club Session"
  },
  {
    id: "mac-01", stationId: "mac", youtubeId: "iNGfYnyv9BU", duration: "2:17",
    title: "Warned You", artist: "Good Morning",
    note: "Melbourne Slacker Pop / Lazy Jangle Guitars"
  },
  {
    id: "mac-02", stationId: "mac", youtubeId: "_fNh0qgGf3s", duration: "2:14",
    title: "20191011 You Made The Bed", artist: "Mac DeMarco",
    note: "One Wayne G Garage Demo / Raw Tape Lo-Fi"
  },
  {
    id: "mac-03", stationId: "mac", youtubeId: "YayjubuA-M4", duration: "3:08",
    title: "On The Square (Demo)", artist: "Mac DeMarco",
    note: "Here Comes The Cowboy Unreleased Synth Demo"
  },
  {
    id: "mac-04", stationId: "mac", youtubeId: "TPzRHfD2UrA", duration: "3:18",
    title: "20191012 Fooled By Love", artist: "Mac DeMarco",
    note: "Bedroom Reel-to-Reel Tape Cassette"
  },
  {
    id: "mac-05", stationId: "mac", youtubeId: "WjZ1f5J8Kr4", duration: "4:04",
    title: "All Of Our Yesterdays", artist: "Mac DeMarco",
    note: "Nostalgic Acoustic Slacker Ballad"
  }
];

export const DEFAULT_TRACKS = tracks.map(track => ({
  ...track,
  station: STATIONS.find(station => station.id === track.stationId),
  cover: `https://i.ytimg.com/vi/${track.youtubeId}/hqdefault.jpg`
}));

export function getTracksByStation(id) {
  return DEFAULT_TRACKS.filter(track => track.stationId === id);
}
