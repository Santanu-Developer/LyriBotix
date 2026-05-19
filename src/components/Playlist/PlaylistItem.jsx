import { Play, Trash2, Music } from 'lucide-react';
import { motion } from 'framer-motion';

export default function PlaylistItem({ song, isPlaying, onPlay, onRemove }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      className={`group flex items-center gap-3 p-3 rounded-xl transition-all duration-300 hover:bg-white/5 border border-transparent hover:border-white/10 ${isPlaying ? 'bg-accent/20 border-accent/30' : ''}`}
    >
      <div className="relative w-10 h-10 rounded-lg overflow-hidden shrink-0 group-hover:shadow-lg transition-shadow">
        <img src={song.albumCover} alt={song.title} className="w-full h-full object-cover" />
        <div className={`absolute inset-0 flex items-center justify-center bg-black/40 transition-opacity ${isPlaying ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
          <button onClick={() => onPlay(song)} className="text-white transform hover:scale-110 active:scale-95 transition-all">
            {isPlaying ? <Music size={16} className="animate-pulse" /> : <Play size={16} fill="currentColor" />}
          </button>
        </div>
      </div>

      <div className="flex-1 min-w-0">
        <h4 className={`text-sm font-bold truncate transition-colors ${isPlaying ? 'text-accent' : 'text-slate-100'}`}>
          {song.title}
        </h4>
        <p className="text-xs text-slate-500 truncate">{song.artist}</p>
      </div>

      <button
        onClick={() => onRemove(song.id)}
        className="opacity-0 group-hover:opacity-100 p-2 text-slate-500 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-all"
      >
        <Trash2 size={16} />
      </button>
    </motion.div>
  );
}
