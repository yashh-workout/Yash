import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Smile, Eye, ArrowUpFromLine, Sparkles, Camera, Image as ImageIcon } from 'lucide-react';

interface TraitImages {
  dimples: string | null;
  eyes: string | null;
  height: string | null;
  nose: string | null;
}

const Her: React.FC = () => {
  const [images, setImages] = useState<TraitImages>({
    dimples: null,
    eyes: null,
    height: null,
    nose: null,
  });

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [activeKey, setActiveKey] = useState<keyof TraitImages | null>(null);

  useEffect(() => {
    const savedImages = localStorage.getItem('her-trait-images');
    if (savedImages) {
      try {
        setImages(JSON.parse(savedImages));
      } catch (e) {
        console.error("Failed to load images", e);
      }
    }
  }, []);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && activeKey) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result as string;
        const newImages = { ...images, [activeKey]: base64 };
        setImages(newImages);
        localStorage.setItem('her-trait-images', JSON.stringify(newImages));
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerUpload = (key: keyof TraitImages) => {
    setActiveKey(key);
    fileInputRef.current?.click();
  };

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const item = {
    hidden: { y: 20, opacity: 0 },
    show: { y: 0, opacity: 1 }
  };

  const traits = [
    {
      key: 'dimples' as keyof TraitImages,
      title: 'Those Dimples',
      desc: "When you smile, the whole world stops. Your dimples are the cutest thing I've ever seen, like little pockets of pure joy on your cheeks.",
      icon: Smile,
    },
    {
      key: 'eyes' as keyof TraitImages,
      title: 'Deep Engaging Eyes',
      desc: "I could get lost in your big, deep eyes forever. They hold so much warmth and mystery. Looking into them is my favorite place to be.",
      icon: Eye,
    },
    {
      key: 'height' as keyof TraitImages,
      title: "Perfectly 5'2\"",
      desc: "You are the perfect height for hugs, for holding hands, for everything. My cute little pocket-sized happiness.",
      icon: ArrowUpFromLine,
    },
    {
      key: 'nose' as keyof TraitImages,
      title: 'The Cutest Nose',
      desc: "Your small, round, pretty nose fits your face so perfectly. It's just another reason why you are undeniably the most beautiful girl.",
      icon: Sparkles,
    }
  ];

  return (
    <div className="min-h-screen pt-24 pb-32 px-6 flex flex-col items-center max-w-6xl mx-auto">
      <input 
        type="file" 
        ref={fileInputRef} 
        onChange={handleImageUpload} 
        className="hidden" 
        accept="image/*"
      />

      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-16"
      >
        <h2 className="text-5xl md:text-6xl font-script text-rose-600 mb-4 drop-shadow-sm">Why I Adore You</h2>
        <p className="text-gray-600 font-sans max-w-lg mx-auto italic text-lg">
          Personalize these memories by adding your favorite photos of her.
        </p>
      </motion.div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full"
      >
        {traits.map((trait) => (
          <motion.div 
            key={trait.key}
            variants={item} 
            className="glass rounded-[2.5rem] p-8 shadow-xl shadow-rose-100/20 flex flex-col sm:flex-row items-center sm:items-start gap-8 group hover:bg-white/60 transition-all duration-500 border border-white/50"
          >
            {/* Image/Icon Container */}
            <div className="relative flex-shrink-0">
              <button 
                onClick={() => triggerUpload(trait.key)}
                className="relative w-32 h-32 rounded-3xl overflow-hidden bg-rose-50 border-2 border-dashed border-rose-200 group-hover:border-rose-400 transition-all duration-300 flex items-center justify-center group/img"
              >
                {images[trait.key] ? (
                  <>
                    <img 
                      src={images[trait.key]!} 
                      alt={trait.title} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover/img:scale-110"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center">
                      <Camera className="text-white" size={24} />
                    </div>
                  </>
                ) : (
                  <div className="flex flex-col items-center text-rose-300 group-hover:text-rose-500 transition-colors">
                    <trait.icon size={40} className="mb-2" />
                    <span className="text-[10px] font-bold uppercase tracking-widest">Add Photo</span>
                  </div>
                )}
              </button>
              
              {/* Tooltip for first-time users */}
              {!images[trait.key] && (
                <div className="absolute -top-3 -right-3 w-6 h-6 bg-rose-500 rounded-full flex items-center justify-center text-white text-[10px] animate-bounce shadow-lg">
                  +
                </div>
              )}
            </div>

            <div className="flex-1 text-center sm:text-left">
              <h3 className="text-2xl font-serif font-bold text-gray-800 mb-3 group-hover:text-rose-600 transition-colors">{trait.title}</h3>
              <p className="text-gray-600 leading-relaxed font-sans text-lg">
                {trait.desc}
              </p>
            </div>
          </motion.div>
        ))}
      </motion.div>
      
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.8 }}
        className="mt-20 p-8 bg-gradient-to-br from-rose-500 to-rose-700 rounded-[3rem] text-white text-center shadow-[0_20px_40px_rgba(225,29,72,0.2)] max-w-3xl relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
        <ImageIcon className="absolute -bottom-4 -right-4 text-white/10" size={120} />
        
        <p className="text-xl md:text-2xl font-medium font-serif italic relative z-10 leading-relaxed">
          "You aren't just my girlfriend. You are my best friend, my soulmate, and my entire world. These photos are just a tiny glimpse of the beauty I see in you every day."
        </p>
        
        <div className="mt-6 flex justify-center gap-2 relative z-10">
          <div className="w-2 h-2 rounded-full bg-white/40"></div>
          <div className="w-12 h-2 rounded-full bg-white"></div>
          <div className="w-2 h-2 rounded-full bg-white/40"></div>
        </div>
      </motion.div>
    </div>
  );
};

export default Her;