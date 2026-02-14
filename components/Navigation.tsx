import React from 'react';
import { Heart, Clock, Stars, Gift } from 'lucide-react';
import { Page } from '../types';
import { motion } from 'framer-motion';

interface NavigationProps {
  currentPage: Page;
  setPage: (page: Page) => void;
}

const Navigation: React.FC<NavigationProps> = ({ currentPage, setPage }) => {
  const navItems = [
    { page: Page.HOME, icon: Heart, label: "Home" },
    { page: Page.HER, icon: Stars, label: "You" },
    { page: Page.TIMELINE, icon: Clock, label: "Us" },
    { page: Page.SURPRISE, icon: Gift, label: "Surprise" },
  ];

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-white/80 backdrop-blur-md px-6 py-3 rounded-full shadow-lg z-50 flex items-center gap-8 border border-rose-100">
      {navItems.map((item) => (
        <button
          key={item.page}
          onClick={() => setPage(item.page)}
          className={`relative flex flex-col items-center justify-center gap-1 transition-colors duration-300 ${
            currentPage === item.page ? 'text-rose-600' : 'text-gray-400 hover:text-rose-400'
          }`}
        >
          {currentPage === item.page && (
            <motion.div
              layoutId="nav-indicator"
              className="absolute -top-10 w-1 h-1 bg-rose-500 rounded-full"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            />
          )}
          <item.icon
            size={24}
            fill={currentPage === item.page ? "currentColor" : "none"}
            className="transition-all duration-300"
          />
          <span className="text-xs font-medium font-sans">{item.label}</span>
        </button>
      ))}
    </div>
  );
};

export default Navigation;