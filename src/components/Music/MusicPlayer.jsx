import { Play, Pause, SkipBack, SkipForward, Volume2, Music, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';

export default function MusicPlayer({ currentSong, isPlaying, onTogglePlay, onNext, onPrevious, onClose }) {
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(0.7);
  const audioRef = useRef(null);

  useEffect(() => {
    if (currentSong && audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(err => console.error("Audio play failed", err));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentSong]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  useEffect(() => {
    const timer = setInterval(() => {
      if (isPlaying && audioRef.current) {
        const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
        setProgress(p || 0);
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [isPlaying]);

  const handleProgressChange = (e) => {
    const newProgress = parseFloat(e.target.value);
    setProgress(newProgress);
    if (audioRef.current) {
      audioRef.current.currentTime = (newProgress / 100) * audioRef.current.duration;
    }
  };

  const handleVolumeChange = (e) => {
    setVolume(parseFloat(e.target.value));
  };

  if (!currentSong) return null;

  return (
    <motion.div
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      exit={{ y: 100 }}
      className="fixed bottom-0 left-0 right-0 z-[100] p-4 pointer-events-none"
    >
      <div className="max-w-7xl mx-auto glass-panel rounded-2xl p-4 shadow-2xl border-t border-white/10 flex items-center gap-4 md:gap-6 pointer-events-auto relative group">
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute -top-3 -right-3 w-8 h-8 bg-slate-800 text-slate-400 hover:text-white rounded-full flex items-center justify-center shadow-xl border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity z-50"
        >
          <X size={16} />
        </button>

        {/* Song Info */}
        <div className="flex items-center gap-3 md:gap-4 min-w-[150px] md:min-w-[200px] w-1/3 md:w-1/4">
          <div className="w-10 h-10 md:w-14 md:h-14 rounded-lg overflow-hidden shrink-0 shadow-lg border border-white/10">
            <img src={currentSong.albumCover} alt={currentSong.title} className="w-full h-full object-cover" />
          </div>
          <div className="truncate">
            <h4 className="font-bold text-slate-100 truncate text-sm md:text-base">{currentSong.title}</h4>
            <p className="text-[10px] md:text-sm text-slate-400 truncate">{currentSong.artist}</p>
          </div>
        </div>

        {/* Controls */}
        <div className="flex-1 flex flex-col items-center gap-1 md:gap-2">
          <div className="flex items-center gap-4 md:gap-6">
            <button className="text-slate-400 hover:text-white transition-colors hidden sm:block" onClick={onPrevious}>
              <SkipBack size={20} md:size={24} fill="currentColor" />
            </button>
            <button
              onClick={onTogglePlay}
              className="w-10 h-10 md:w-12 md:h-12 bg-white text-slate-900 rounded-full flex items-center justify-center hover:scale-110 active:scale-95 transition-all shadow-xl"
            >
              {isPlaying ? <Pause size={20} md:size={24} fill="currentColor" /> : <Play size={20} md:size={24} fill="currentColor" className="ml-1" />}
            </button>
            <button className="text-slate-400 hover:text-white transition-colors hidden sm:block" onClick={onNext}>
              <SkipForward size={20} md:size={24} fill="currentColor" />
            </button>
          </div>
          
          <div className="w-full flex items-center gap-2 md:gap-3 px-2 md:px-4">
            <span className="text-[8px] md:text-[10px] text-slate-500 min-w-[25px] md:min-w-[30px]">
              {audioRef.current ? Math.floor(audioRef.current.currentTime / 60) + ":" + (Math.floor(audioRef.current.currentTime % 60)).toString().padStart(2, '0') : "0:00"}
            </span>
            <div className="flex-1 relative h-1 md:h-1.5 bg-slate-700 rounded-full overflow-hidden">
              <input
                type="range"
                min="0"
                max="100"
                step="0.1"
                value={progress}
                onChange={handleProgressChange}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
              />
              <div 
                className="absolute top-0 left-0 h-full bg-gradient-to-r from-accent to-secondary transition-all"
                style={{ width: `${progress}%` }}
              />
              <div 
                className="absolute top-0 left-0 h-full w-full bg-slate-700/50"
              />
            </div>
            <span className="text-[8px] md:text-[10px] text-slate-500 min-w-[25px] md:min-w-[30px]">
              {audioRef.current && !isNaN(audioRef.current.duration) ? Math.floor(audioRef.current.duration / 60) + ":" + (Math.floor(audioRef.current.duration % 60)).toString().padStart(2, '0') : "3:00"}
            </span>
          </div>
        </div>

        {/* Volume & Extras */}
        <div className="hidden md:flex items-center gap-4 w-1/4 justify-end">
          <div className="flex items-center gap-2 group/vol relative">
            <Volume2 size={20} className="text-slate-400 group-hover/vol:text-white transition-colors" />
            <div className="w-24 h-1 bg-slate-700 rounded-full overflow-hidden relative">
              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={volume}
                onChange={handleVolumeChange}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
              />
              <div 
                className="absolute top-0 left-0 h-full bg-accent"
                style={{ width: `${volume * 100}%` }}
              />
            </div>
          </div>
          <button className="p-2 text-slate-400 hover:text-white transition-colors">
            <Music size={20} />
          </button>
        </div>

        {/* Mobile Volume (Compact) */}
        <div className="md:hidden flex items-center justify-end w-fit">
           <button className="p-2 text-slate-400" onClick={onClose}>
             <X size={20} />
           </button>
        </div>

        <audio
          ref={audioRef}
          src={currentSong.previewUrl}
          onEnded={onNext}
          className="hidden"
        />
      </div>
    </motion.div>
  );
}
