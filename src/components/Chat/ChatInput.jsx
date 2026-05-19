import { Send } from 'lucide-react';
import { useState } from 'react';

export default function ChatInput({ onSendMessage, disabled }) {
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (message.trim() && !disabled) {
      onSendMessage(message);
      setMessage('');
    }
  };

  return (
    <form 
      onSubmit={handleSubmit}
      className="p-4 border-t border-white/10 glass-panel"
    >
      <div className="relative group">
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="How are you feeling today?"
          disabled={disabled}
          className="w-full bg-slate-800/50 border border-white/10 rounded-xl py-3 px-4 pr-12 focus:outline-none focus:ring-2 focus:ring-accent/50 text-slate-100 placeholder:text-slate-400 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        />
        <button
          type="submit"
          disabled={!message.trim() || disabled}
          className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-accent hover:bg-accent/90 disabled:bg-slate-700 disabled:text-slate-500 text-white rounded-lg transition-all"
        >
          <Send size={18} />
        </button>
      </div>
    </form>
  );
}
