import { motion } from 'framer-motion';

export default function TypingIndicator() {
  return (
    <div className="flex gap-1 items-center px-4 py-3 bg-slate-800/50 rounded-2xl w-fit border border-slate-700 ml-11">
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className="w-1.5 h-1.5 bg-slate-400 rounded-full"
          animate={{ opacity: [0.3, 1, 0.3], y: [0, -4, 0] }}
          transition={{
            duration: 1,
            repeat: Infinity,
            delay: i * 0.2,
          }}
        />
      ))}
    </div>
  );
}
