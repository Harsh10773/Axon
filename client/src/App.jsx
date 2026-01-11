import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import NavigationRail from './components/NavigationRail';
import Sidebar from './components/Sidebar';
import ChatWindow from './components/ChatWindow';
import LoginModal from './components/LoginModal';
import useChatStore from './store/chatStore';

function App() {
  const { currentChannel, currentUser, fetchFriends } = useChatStore();

  useEffect(() => {
    if (currentUser) {
      fetchFriends();
    }
  }, [currentUser]);

  return (
    <div className="flex h-screen w-full bg-brand-chat text-slate-800 antialiased overflow-hidden">
      {/* 0. Authentication Overlay */}
      <LoginModal />

      {/* Three-Pane Layout */}

      {/* 1. Left (Navigation Rail) - Servers/Workspace */}
      <NavigationRail />

      {/* 2. Middle (Sidebar) - Channels/DMs */}
      <Sidebar />

      {/* 3. Right (Main Stage) - Active Conversation */}
      <main className="flex-1 flex flex-col relative overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentChannel}
            initial={{ opacity: 0, scale: 0.99 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.01 }}
            transition={{ duration: 0.2 }}
            className="flex-1 flex flex-col h-full overflow-hidden"
          >
            <ChatWindow />
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}

export default App;
