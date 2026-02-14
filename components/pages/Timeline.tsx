import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, HeartHandshake, Infinity as InfinityIcon, Camera, Heart, Plus } from 'lucide-react';

const Timeline: React.FC = () => {
  const [usImage, setUsImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const saved = localStorage.getItem('us-timeline-image');
    if (saved) setUsImage(saved);
  }, []);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result as string;
        setUsImage(base64);
        localStorage.setItem('us-timeline-image', base64);
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerUpload = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="min-h-screen pt-24 pb-48 px-6 max-w-4xl mx-auto flex flex-col items-center">
      <motion.h2 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-5xl md:text-6xl font-script text-rose-600 mb-16 drop-shadow-sm"
      >
        Our Journey Together
      </motion.h2>

      <div className="relative w-full border-l-2 border-rose-200 pl-8 md:pl-16 py-4 space-y-16 mb-20">
        {/* Event 1 */}
        <motion.div 
          initial={{ x: -50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true }}
          className="relative group"
        >
          <div className="absolute -left-[43px] md:-left-[67px] top-0 bg-rose-500 text-white p-2.5 rounded-full ring-4 ring-rose-50 shadow-lg group-hover:scale-110 transition-transform">
            <Calendar size={22} />
          </div>
          <div className="glass p-8 rounded-3xl shadow-xl shadow-rose-100/10 border border-white/50 hover:bg-white/60 transition-colors duration-500">
            <span className="text-sm font-bold text-rose-400 uppercase tracking-widest block mb-2">June 27, 2024</span>
            <h3 className="text-3xl font-serif font-bold text-gray-800 mb-4">The Day Everything Changed</h3>
            <p className="text-gray-600 text-lg leading-relaxed italic">
              "The beginning of forever. This date is etched in my heart. The moment our paths crossed, I knew something special was about to happen. Every second since has been a gift."
            </p>
          </div>
        </motion.div>

        {/* Event 2 */}
        <motion.div 
          initial={{ x: -50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="relative group"
        >
          <div className="absolute -left-[43px] md:-left-[67px] top-0 bg-rose-500 text-white p-2.5 rounded-full ring-4 ring-rose-50 shadow-lg group-hover:scale-110 transition-transform">
            <HeartHandshake size={22} />
          </div>
          <div className="glass p-8 rounded-3xl shadow-xl shadow-rose-100/10 border border-white/50 hover:bg-white/60 transition-colors duration-500">
            <span className="text-sm font-bold text-rose-400 uppercase tracking-widest block mb-2">Unbreakable Connection</span>
            <h3 className="text-3xl font-serif font-bold text-gray-800 mb-4">Zero Breaks, Absolute Love</h3>
            <p className="text-gray-600 text-lg leading-relaxed italic">
              "Through thick and thin, we've never taken a break. Our connection is too strong, our love too real. It's always been us, standing together, building something beautiful."
            </p>
          </div>
        </motion.div>

        {/* Event 3 */}
        <motion.div 
          initial={{ x: -50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="relative group"
        >
          <div className="absolute -left-[43px] md:-left-[67px] top-0 bg-rose-500 text-white p-2.5 rounded-full ring-4 ring-rose-50 shadow-lg group-hover:scale-110 transition-transform">
            <InfinityIcon size={22} />
          </div>
          <div className="glass p-8 rounded-3xl shadow-xl shadow-rose-100/10 border border-white/50 hover:bg-white/60 transition-colors duration-500">
            <span className="text-sm font-bold text-rose-400 uppercase tracking-widest block mb-2">Infinite Future</span>
            <h3 className="text-3xl font-serif font-bold text-gray-800 mb-4">Our Best Years Ahead</h3>
            <p className="text-gray-600 text-lg leading-relaxed italic">
              "We've built so many awesome memories already, and you're only 17. Imagine all the beautiful decades we have ahead. My favorite memories are the ones we haven't made yet."
            </p>
          </div>
        </motion.div>
      </div>
      
      {/* Photo Memory Section */}
      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="flex flex-col items-center w-full"
      >
        <input 
          type="file" 
          ref={fileInputRef} 
          onChange={handleImageUpload} 
          className="hidden" 
          accept="image/*"
        />

        <div className="relative group cursor-pointer" onClick={triggerUpload}>
          <motion.div
            whileHover={{ rotate: 2, scale: 1.02 }}
            className="bg-white p-4 pb-16 md:p-6 md:pb-20 shadow-2xl rounded-sm border border-gray-100 relative max-w-sm sm:max-w-md w-full"
          >
            <div className="aspect-[4/5] bg-rose-50 rounded-sm overflow-hidden relative flex items-center justify-center border border-gray-50">
              <AnimatePresence mode="wait">
                {usImage ? (
                  <motion.img 
                    key="actual-image"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    src={usImage} 
                    alt="Our Memory" 
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <motion.div 
                    key="placeholder"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex flex-col items-center gap-4 text-rose-300 px-8 text-center"
                  >
                    <div className="w-20 h-20 rounded-full bg-rose-100 flex items-center justify-center mb-2">
                       <Plus size={40} className="text-rose-400" />
                    </div>
                    <p className="font-serif italic text-lg text-rose-400/80">Add our favorite picture here to make this page truly ours.</p>
                  </motion.div>
                )}
              </AnimatePresence>
              
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[2px]">
                 <div className="bg-white/90 p-4 rounded-full shadow-lg">
                    <Camera className="text-rose-600" size={32} />
                 </div>
              </div>
            </div>
            
            <div className="absolute bottom-6 left-0 right-0 text-center px-4">
              <p className="font-script text-3xl md:text-5xl text-rose-600 leading-none">Making history together...</p>
            </div>
          </motion.div>
          
          {/* Decorative hearts around the frame */}
          <div className="absolute -top-4 -right-4 text-rose-400 animate-float opacity-40">
            <Heart fill="currentColor" size={32} />
          </div>
          <div className="absolute -bottom-6 -left-6 text-rose-300 animate-float-delayed opacity-40">
            <Heart fill="currentColor" size={24} />
          </div>
        </div>

        <motion.div
          animate={{ opacity: [0.4, 0.8, 0.4] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="mt-8 flex items-center gap-2 text-rose-400 font-sans font-bold text-xs uppercase tracking-[0.4em]"
        >
          <Camera size={14} /> Click to update our memory
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Timeline;