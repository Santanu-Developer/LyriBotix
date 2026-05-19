import { Plus, ListMusic, ChevronDown, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import PlaylistItem from './PlaylistItem';

export default function PlaylistPanel({ playlists, currentSong, isPlaying, onPlay, onRemoveSong, onCreatePlaylist }) {
  return (
    <div className="flex flex-col h-full glass-panel border-l border-white/5 bg-slate-900/40">
      <div className="p-6 border-b border-white/5 flex items-center justify-between bg-slate-900/30">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-secondary/20 text-secondary rounded-lg shadow-lg">
            <ListMusic size={20} />
          </div>
          <h2 className="text-xl font-bold text-slate-100">Playlists</h2>
        </div>
        <button
          onClick={() => onCreatePlaylist("New Playlist " + (playlists.length + 1))}
          className="p-2 bg-accent/20 text-accent hover:bg-accent/30 rounded-lg transition-all transform hover:scale-110 active:scale-95 shadow-lg border border-accent/20"
        >
          <Plus size={20} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-6 scroll-smooth">
        {playlists.map((playlist) => (
          <div key={playlist.id} className="space-y-3">
            <div className="flex items-center justify-between px-2 group cursor-pointer">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center text-slate-400 group-hover:bg-slate-700 transition-all border border-white/5">
                  <ListMusic size={18} />
                </div>
                <div className="truncate">
                  <h3 className="text-sm font-bold text-slate-100 truncate group-hover:text-accent transition-colors">{playlist.name}</h3>
                  <p className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold">{playlist.songs.length} songs</p>
                </div>
              </div>
              <button className="text-slate-500 hover:text-white transition-colors">
                {playlist.isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
              </button>
            </div>

            <AnimatePresence>
              {playlist.isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden space-y-1"
                >
                  {playlist.songs.length === 0 ? (
                    <div className="py-8 text-center border-2 border-dashed border-white/5 rounded-xl">
                      <p className="text-xs text-slate-500">No songs added yet</p>
                      <button className="text-[10px] text-accent mt-1 hover:underline">Add from recommendations</button>
                    </div>
                  ) : (
                    playlist.songs.map((song) => (
                      <PlaylistItem
                        key={song.id}
                        song={song}
                        isPlaying={isPlaying && currentSong?.id === song.id}
                        onPlay={onPlay}
                        onRemove={(songId) => onRemoveSong(playlist.id, songId)}
                      />
                    ))
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </div>
  );
}
