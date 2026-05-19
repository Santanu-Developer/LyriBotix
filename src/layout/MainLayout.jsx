import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ListMusic, MessageSquare, LogOut, User } from 'lucide-react';
import { useState } from 'react';

export default function MainLayout({ children, chat, playlist, player, user, onLogout }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  return (
    <div className="h-screen flex flex-col bg-slate-950 text-slate-100 overflow-hidden relative">
      {/* Header - Always visible to some extent for brand */}
      <div className="flex items-center justify-between p-4 bg-slate-900/50 border-b border-white/5 z-50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center shadow-lg">
            <span className="font-bold text-white text-sm">LB</span>
          </div>
          <h1 className="text-xl font-bold bg-gradient-to-r from-accent to-secondary bg-clip-text text-transparent">LyriBotix</h1>
        </div>
        <div className="flex items-center gap-4">
          {user && (
            <div className="relative">
              <button 
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="flex items-center gap-2 px-3 py-1.5 bg-slate-800/50 hover:bg-slate-800 rounded-full border border-white/5 transition-all group"
              >
                <div className="w-6 h-6 bg-accent/20 text-accent rounded-full flex items-center justify-center">
                  <User size={14} />
                </div>
                <span className="text-sm font-semibold text-slate-200 group-hover:text-white transition-colors hidden sm:inline-block">
                  {user.name}
                </span>
              </button>

              <AnimatePresence>
                {showUserMenu && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute right-0 mt-2 w-48 bg-slate-900 border border-white/10 rounded-2xl shadow-2xl p-2 z-[100]"
                  >
                    <button
                      onClick={onLogout}
                      className="w-full flex items-center gap-3 px-4 py-2 text-sm text-red-400 hover:bg-red-400/10 rounded-xl transition-all"
                    >
                      <LogOut size={16} />
                      Logout
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}
          
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="lg:hidden p-2 text-slate-400 hover:text-white transition-colors"
          >
            {isSidebarOpen ? <X size={24} /> : <ListMusic size={24} />}
          </button>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden relative">
        {/* Main Content (Recommendations) - Now takes full width on Desktop unless Sidebar is open */}
        <main className="flex-1 overflow-y-auto bg-slate-950/50 custom-scrollbar pb-32">
          <div className="max-w-7xl mx-auto p-4 lg:p-8">
            {children}
          </div>
        </main>

        {/* Right Side: Playlist Panel (Sidebar on Desktop, Drawer on Mobile) */}
        <aside className={`
          fixed lg:relative inset-y-0 right-0 z-[60] lg:z-auto
          w-[300px] sm:w-[350px] lg:w-[350px] xl:w-[400px]
          bg-slate-950 border-l border-white/5
          transition-transform duration-300 shadow-2xl lg:shadow-none
          ${isSidebarOpen || window.innerWidth >= 1024 ? 'translate-x-0' : 'translate-x-full'}
        `}>
          {playlist}
        </aside>

        {/* Floating Chat Pop-up Window */}
        <AnimatePresence>
          {isChatOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 50, x: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0, x: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 50, x: 50 }}
              className="fixed bottom-28 right-6 lg:right-10 z-[120] w-[90vw] sm:w-[400px] h-[500px] lg:h-[600px] shadow-2xl rounded-3xl overflow-hidden border border-white/10 ring-1 ring-white/5 bg-slate-900/95 backdrop-blur-xl flex flex-col"
            >
              {/* Pop-up Header */}
              <div className="p-4 border-b border-white/5 bg-slate-800/50 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
                    <MessageSquare size={16} className="text-white" />
                  </div>
                  <span className="font-bold">LyriBotix AI</span>
                </div>
                <button 
                  onClick={() => setIsChatOpen(false)}
                  className="p-2 hover:bg-white/10 rounded-full transition-colors text-slate-400 hover:text-white"
                >
                  <X size={20} />
                </button>
              </div>
              
              {/* Chat Content Container */}
              <div className="flex-1 overflow-hidden">
                {chat}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Floating Chat Button (Trigger) */}
        {!isChatOpen && (
          <motion.button
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsChatOpen(true)}
            className="fixed bottom-28 right-6 lg:right-10 z-[120] w-16 h-16 bg-accent text-white rounded-full flex items-center justify-center shadow-2xl cursor-pointer"
          >
            <MessageSquare size={32} />
            <div className="absolute -top-1 -right-1 w-4 h-4 bg-secondary rounded-full border-2 border-slate-950" />
          </motion.button>
        )}

        {/* Mobile Overlay for Playlist Drawer */}
        <AnimatePresence>
          {isSidebarOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSidebarOpen(false)}
              className="lg:hidden fixed inset-0 bg-black/70 backdrop-blur-sm z-50"
            />
          )}
        </AnimatePresence>
      </div>

      {/* Bottom: Player - Fixed at the bottom of the whole layout */}
      <div className="relative z-[110]">
        {player}
      </div>
    </div>
  );
}
