import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';

const Hero: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const startDate = new Date('2024-06-27T00:00:00');

    const timer = setInterval(() => {
      const now = new Date();
      const difference = now.getTime() - startDate.getTime();

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((difference / 1000 / 60) % 60);
      const seconds = Math.floor((difference / 1000) % 60);

      setTimeLeft({ days, hours, minutes, seconds });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center p-6 pb-24 relative">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="mb-12 z-10"
      >
        <motion.div 
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, repeat: Infinity, repeatType: "reverse" }}
          className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-rose-500/10 text-rose-600 text-sm font-bold tracking-widest mb-6 border border-rose-500/20 backdrop-blur-sm"
        >
          <Sparkles size={14} />
          <span>CELEBRATING OUR LOVE</span>
          <Sparkles size={14} />
        </motion.div>
        
        <h1 className="text-7xl md:text-9xl font-script text-rose-600 mb-4 drop-shadow-md">
          Happy Valentine's Day
        </h1>
        <p className="text-2xl md:text-3xl text-rose-400 font-serif italic max-w-2xl mx-auto leading-relaxed">
          To the girl who changed my world on June 27th
        </p>
      </motion.div>

      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.4, duration: 1 }}
        className="w-full max-w-5xl grid grid-cols-2 lg:grid-cols-4 gap-6 z-10 px-4"
      >
        {[
          { label: 'Days', value: timeLeft.days },
          { label: 'Hours', value: timeLeft.hours },
          { label: 'Minutes', value: timeLeft.minutes },
          { label: 'Seconds', value: timeLeft.seconds },
        ].map((item, index) => (
          <motion.div 
            key={item.label} 
            whileHover={{ y: -8, scale: 1.02 }}
            className="glass p-8 rounded-[2.5rem] shadow-xl shadow-rose-200/20 flex flex-col items-center justify-center group transition-all duration-500 hover:border-rose-300"
          >
            <span className="text-5xl md:text-6xl font-bold text-rose-600 font-sans tabular-nums drop-shadow-sm group-hover:text-rose-500 transition-colors">
              {item.value}
            </span>
            <div className="h-px w-8 bg-rose-200 my-3 group-hover:w-16 transition-all"></div>
            <span className="text-rose-400 text-xs uppercase font-bold tracking-[0.3em]">{item.label}</span>
          </motion.div>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="mt-16 flex items-center gap-3 text-rose-500 font-serif text-lg md:text-xl font-medium z-10 bg-white/40 px-8 py-3 rounded-full backdrop-blur-sm border border-white/50"
      >
        <Heart className="animate-pulse fill-rose-500" size={24} />
        <span>Loving you every second since 2024</span>
        <Heart className="animate-pulse fill-rose-500" size={24} />
      </motion.div>
    </div>
  );
};

export default Hero;