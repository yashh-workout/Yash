import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Page } from './types';
import Navigation from './components/Navigation';
import FloatingHearts from './components/FloatingHearts';
import Hero from './components/pages/Hero';
import Her from './components/pages/Her';
import Timeline from './components/pages/Timeline';
import Surprise from './components/pages/Surprise';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.HOME);

  const renderPage = () => {
    switch (currentPage) {
      case Page.HOME:
        return <Hero />;
      case Page.HER:
        return <Her />;
      case Page.TIMELINE:
        return <Timeline />;
      case Page.SURPRISE:
        return <Surprise />;
      default:
        return <Hero />;
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden font-sans selection:bg-rose-200 selection:text-rose-900">
      {/* Dynamic Background Blobs */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-rose-200/40 rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
        <div className="absolute top-[20%] right-[-10%] w-[45%] h-[45%] bg-champagne/40 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-[-10%] left-[20%] w-[55%] h-[55%] bg-pink-100/40 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000"></div>
      </div>

      <FloatingHearts />
      
      <main className="relative z-10 w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="w-full"
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      <Navigation currentPage={currentPage} setPage={setCurrentPage} />
      
      {/* Audio Visualizer Hint (Aesthetic only) */}
      <div className="fixed top-6 right-6 z-50 flex gap-1.5 items-end h-8 opacity-60">
          <div className="w-1.5 bg-rose-500 rounded-full animate-[pulse_1s_ease-in-out_infinite] h-4"></div>
          <div className="w-1.5 bg-rose-400 rounded-full animate-[pulse_1.5s_ease-in-out_infinite] h-8"></div>
          <div className="w-1.5 bg-rose-500 rounded-full animate-[pulse_1.2s_ease-in-out_infinite] h-6"></div>
          <div className="w-1.5 bg-rose-300 rounded-full animate-[pulse_0.8s_ease-in-out_infinite] h-3"></div>
      </div>
    </div>
  );
};

export default App;