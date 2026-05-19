import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { initialState } from '../state/initialState';
import { sendChatMessage, getRecommendedSongs, createPlaylist, addSongToPlaylist } from '../services/api';
import ChatContainer from '../components/Chat/ChatContainer';
import SongCard from '../components/Music/SongCard';
import MusicPlayer from '../components/Music/MusicPlayer';
import PlaylistPanel from '../components/Playlist/PlaylistPanel';
import MainLayout from '../layout/MainLayout';

export default function Home({ user, onLogout }) {
  const [state, setState] = useState(initialState);

  const handleSendMessage = async (text) => {
    // 1. Add user message
    const userMsg = {
      id: Date.now(),
      text,
      sender: 'user',
      timestamp: new Date().toISOString(),
    };

    setState((prev) => ({
      ...prev,
      messages: [...prev.messages, userMsg],
      isTyping: true,
    }));

    // 2. Get AI response
    try {
      const aiResponse = await sendChatMessage(text);
      setState((prev) => ({
        ...prev,
        messages: [...prev.messages, aiResponse],
        isTyping: false,
      }));

      // 3. Update recommendations based on mood
      const newSongs = await getRecommendedSongs(text);
      setState((prev) => ({
        ...prev,
        recommendedSongs: [...newSongs, ...prev.recommendedSongs].slice(0, 10),
      }));
    } catch (error) {
      console.error("Failed to get AI response", error);
      setState((prev) => ({ ...prev, isTyping: false }));
    }
  };

  const handlePlaySong = (song) => {
    setState((prev) => ({
      ...prev,
      currentSong: song,
      isPlaying: prev.currentSong?.id === song.id ? !prev.isPlaying : true,
    }));
  };

  const handleAddToPlaylist = async (playlistId, song) => {
    try {
      await addSongToPlaylist(playlistId, song);
      setState((prev) => ({
        ...prev,
        playlists: prev.playlists.map((p) =>
          p.id === playlistId ? { ...p, songs: [...p.songs, song] } : p
        ),
      }));
    } catch (error) {
      console.error("Failed to add song to playlist", error);
    }
  };

  const handleRemoveSong = (playlistId, songId) => {
    setState((prev) => ({
      ...prev,
      playlists: prev.playlists.map((p) =>
        p.id === playlistId ? { ...p, songs: p.songs.filter((s) => s.id !== songId) } : p
      ),
    }));
  };

  const handleCreatePlaylist = async (name) => {
    try {
      const newPlaylist = await createPlaylist(name);
      setState((prev) => ({
        ...prev,
        playlists: [...prev.playlists, newPlaylist],
      }));
    } catch (error) {
      console.error("Failed to create playlist", error);
    }
  };

  return (
    <MainLayout
      user={user}
      onLogout={onLogout}
      chat={
        <ChatContainer
          messages={state.messages}
          onSendMessage={handleSendMessage}
          isTyping={state.isTyping}
        />
      }
      playlist={
        <PlaylistPanel
          playlists={state.playlists}
          currentSong={state.currentSong}
          isPlaying={state.isPlaying}
          onPlay={handlePlaySong}
          onRemoveSong={handleRemoveSong}
          onCreatePlaylist={handleCreatePlaylist}
        />
      }
      player={
        <MusicPlayer
          currentSong={state.currentSong}
          isPlaying={state.isPlaying}
          onTogglePlay={() => setState((prev) => ({ ...prev, isPlaying: !prev.isPlaying }))}
          onNext={() => {}} // In a real app, this would play the next song
          onPrevious={() => {}} // In a real app, this would play the previous song
          onClose={() => setState((prev) => ({ ...prev, currentSong: null, isPlaying: false }))}
        />
      }
    >
      <header className="mb-10 flex flex-col items-center text-center space-y-4">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="w-16 h-16 bg-gradient-to-tr from-accent to-secondary rounded-2xl flex items-center justify-center shadow-2xl"
        >
          <span className="text-3xl font-black text-white italic">LB</span>
        </motion.div>
        <div>
          <h2 className="text-4xl font-black tracking-tight text-white sm:text-5xl">
            Mood <span className="text-accent italic">Recommendations</span>
          </h2>
          <p className="mt-2 text-slate-400 max-w-lg mx-auto">
            Discover music that matches your vibe. Tell LyriBotix how you're feeling and get instant suggestions.
          </p>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        <AnimatePresence>
          {state.recommendedSongs.map((song, index) => (
            <motion.div
              key={song.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <SongCard
                song={song}
                isPlaying={state.isPlaying && state.currentSong?.id === song.id}
                onPlay={handlePlaySong}
                onAddToPlaylist={(song) => handleAddToPlaylist(state.playlists[0].id, song)}
                isAdded={state.playlists[0].songs.some((s) => s.id === song.id)}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </MainLayout>
  );
}
