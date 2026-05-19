import { motion } from 'framer-motion';
import { User, Bot } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export default function ChatMessage({ message }) {
  const isAi = message.sender === 'ai';

  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      className={cn(
        "flex w-full mb-4 items-start gap-3",
        isAi ? "flex-row" : "flex-row-reverse"
      )}
    >
      <div className={cn(
        "w-8 h-8 rounded-full flex items-center justify-center shrink-0",
        isAi ? "bg-accent" : "bg-secondary"
      )}>
        {isAi ? <Bot size={18} /> : <User size={18} />}
      </div>
      
      <div className={cn(
        "max-w-[80%] px-4 py-3 rounded-2xl shadow-lg",
        isAi 
          ? "bg-slate-800 text-slate-100 rounded-tl-none border border-slate-700" 
          : "bg-accent text-white rounded-tr-none"
      )}>
        <p className="text-sm leading-relaxed">{message.text}</p>
        <span className="text-[10px] opacity-50 mt-1 block">
          {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </span>
      </div>
    </motion.div>
  );
}
