import { Play, Pause, Plus, Check } from 'lucide-react';
import { motion } from 'framer-motion';

export default function SongCard({ song, isPlaying, onPlay, onAddToPlaylist, isAdded }) {
  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.02 }}
      className="group relative bg-slate-800/40 border border-white/5 rounded-2xl p-4 hover:bg-slate-800/80 transition-all duration-300 glass-panel shadow-xl"
    >
      <div className="relative aspect-square mb-4 rounded-xl overflow-hidden">
        <img
          src={song.albumCover}
          alt={song.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
          <button
            onClick={() => onPlay(song)}
            className="w-12 h-12 bg-accent text-white rounded-full flex items-center justify-center shadow-lg transform hover:scale-110 active:scale-95 transition-all"
          >
            {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" className="ml-1" />}
          </button>
          <button
            onClick={() => onAddToPlaylist(song)}
            disabled={isAdded}
            className={`w-12 h-12 ${isAdded ? 'bg-secondary' : 'bg-white/20 hover:bg-white/30'} text-white backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg transform hover:scale-110 active:scale-95 transition-all`}
          >
            {isAdded ? <Check size={24} /> : <Plus size={24} />}
          </button>
        </div>
      </div>

      <div className="space-y-1">
        <h3 className="font-bold text-slate-100 truncate text-lg group-hover:text-accent transition-colors">
          {song.title}
        </h3>
        <p className="text-sm text-slate-400 truncate">{song.artist}</p>
      </div>

      {isPlaying && (
        <div className="absolute top-4 right-4 flex gap-1">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="w-1 h-3 bg-accent rounded-full"
              animate={{ height: [8, 16, 8] }}
              transition={{
                duration: 0.6,
                repeat: Infinity,
                delay: i * 0.2,
              }}
            />
          ))}
        </div>
      )}
    </motion.div>
  );
}
