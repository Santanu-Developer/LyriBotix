export const initialState = {
  messages: [
    {
      id: 1,
      text: "Hello! I'm LyriBotix, your AI Mood-Based Music Assistant. How are you feeling today?",
      sender: "ai",
      timestamp: new Date().toISOString(),
    },
  ],
  recommendedSongs: [
    {
      id: 1,
      title: "Abstract Fashion",
      artist: "QubeSounds",
      albumCover: "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?w=300&h=300&fit=crop",
      previewUrl: "https://cdn.pixabay.com/audio/2022/03/24/audio_90393f9e4f.mp3",
    },
    {
      id: 2,
      title: "Lofi Study",
      artist: "FASSounds",
      albumCover: "https://images.unsplash.com/photo-1493225255756-d9584f8606e9?w=300&h=300&fit=crop",
      previewUrl: "https://cdn.pixabay.com/audio/2022/05/27/audio_180873748b.mp3",
    },
    {
      id: 3,
      title: "The Beat of Nature",
      artist: "Olexy",
      albumCover: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=300&h=300&fit=crop",
      previewUrl: "https://cdn.pixabay.com/audio/2022/01/21/audio_31743c5825.mp3",
    }
  ],
  playlists: [
    {
      id: 1,
      name: "My Favorites",
      songs: [],
      isOpen: true,
    },
  ],
  currentSong: null,
  isPlaying: false,
  isTyping: false,
};
