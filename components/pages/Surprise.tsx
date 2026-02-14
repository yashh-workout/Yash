import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Gift, Send, Edit3, X, Heart, Sparkles, RefreshCw, Fingerprint } from 'lucide-react';
import Confetti from 'react-confetti';

type ProposalStatus = 'pending' | 'accepted' | 'rejected';
type AnimationStage = 
  | 'walking' 
  | 'kissing' 
  | 'merging' 
  | 'ball' 
  | 'exploded' 
  | 'message1' 
  | 'message2' 
  | 'message3' 
  | 'missing-piece' 
  | 'heart-zoom' 
  | 'final';

const Surprise: React.FC = () => {
  const [status, setStatus] = useState<ProposalStatus>('pending');
  const [animStage, setAnimStage] = useState<AnimationStage>('walking');
  const [piecesCollected, setPiecesCollected] = useState<number[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [message, setMessage] = useState("I love you more than words can say. You are my everything.");
  const [windowSize, setWindowSize] = useState({ width: window.innerWidth, height: window.innerHeight });
  const constraintsRef = useRef(null);

  useEffect(() => {
    const saved = localStorage.getItem('valentine-message');
    if (saved) setMessage(saved);

    const handleResize = () => setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Sequence handling for messages
  useEffect(() => {
    if (animStage === 'message1') {
      const timer = setTimeout(() => setAnimStage('message2'), 3000);
      return () => clearTimeout(timer);
    }
    if (animStage === 'message2') {
      const timer = setTimeout(() => setAnimStage('message3'), 3000);
      return () => clearTimeout(timer);
    }
    if (animStage === 'message3') {
      const timer = setTimeout(() => setAnimStage('missing-piece'), 3000);
      return () => clearTimeout(timer);
    }
  }, [animStage]);

  const handleYes = () => {
    setStatus('accepted');
    setAnimStage('walking');
  };
  
  const handleNo = () => setStatus('rejected');
  
  const isMobile = windowSize.width < 768;
  const snapThreshold = isMobile ? 100 : 160;

  const collectPiece = (id: number) => {
    if (!piecesCollected.includes(id)) {
      const newCollected = [...piecesCollected, id];
      setPiecesCollected(newCollected);
      if (newCollected.length === 3) {
        setTimeout(() => setAnimStage('message1'), 1200);
      }
    }
  };

  const reset = () => {
    setStatus('pending');
    setAnimStage('walking');
    setPiecesCollected([]);
    setIsOpen(false);
  };

  const handleSave = () => {
    localStorage.setItem('valentine-message', message);
    setIsEditing(false);
  };

  const Stickman = ({ isGirl, isDancing, isKissing }: { isGirl?: boolean; isDancing: boolean; isKissing?: boolean }) => (
    <motion.svg 
      viewBox="0 0 100 150" 
      className="w-16 h-28 md:w-44 md:h-64 drop-shadow-[0_20px_40px_rgba(0,0,0,0.4)]"
      animate={isDancing ? {
        y: [0, -8, 0],
      } : {}}
      transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
    >
      <motion.circle 
        cx="50" cy="30" r="15" fill="none" stroke="currentColor" strokeWidth="3" 
        animate={isKissing ? { 
          x: isGirl ? -8 : 8, 
          rotate: isGirl ? -20 : 20,
          y: -2
        } : {}}
      />
      {isGirl && <path d="M35 15 L50 0 L65 15" fill="none" stroke="currentColor" strokeWidth="2" />}
      <line x1="50" y1="45" x2="50" y2="100" stroke="currentColor" strokeWidth="3" />
      <motion.line 
        x1="50" y1="60" x2={isGirl ? "85" : "15"} y2="45" 
        stroke="currentColor" strokeWidth="3"
        animate={isDancing ? { y2: [45, 75, 45] } : (isKissing ? { x2: isGirl ? 60 : 40, y2: 65 } : {})}
        transition={{ duration: 1.2, repeat: isDancing ? Infinity : 0, ease: "easeInOut" }}
      />
      <motion.line 
        x1="50" y1="60" x2={isGirl ? "15" : "85"} y2="45" 
        stroke="currentColor" strokeWidth="3"
        animate={isDancing ? { y2: [75, 45, 75] } : (isKissing ? { x2: isGirl ? 40 : 60, y2: 65 } : {})}
        transition={{ duration: 1.2, repeat: isDancing ? Infinity : 0, ease: "easeInOut" }}
      />
      <line x1="50" y1="100" x2="30" y2="140" stroke="currentColor" strokeWidth="3" />
      <line x1="50" y1="100" x2="70" y2="140" stroke="currentColor" strokeWidth="3" />
      {isGirl && <path d="M20 100 L50 70 L80 100 Z" fill="currentColor" opacity="0.15" />}
    </motion.svg>
  );

  const piecePaths = [
    "M 50 50 L 50 0 A 50 50 0 0 1 100 50 L 80 65 L 65 55 Z", // Top Right
    "M 50 50 L 65 55 L 80 65 L 100 50 A 50 50 0 0 1 50 100 L 35 75 Z", // Bottom Right
    "M 50 50 L 35 75 L 50 100 A 50 50 0 0 1 0 50 L 30 40 Z", // Bottom Left
    "M 50 50 L 30 40 L 0 50 A 50 50 0 0 1 50 0 L 50 50 Z", // Top Left (Missing)
  ];

  const scatterPositions = isMobile ? [
    { x: -windowSize.width / 3, y: -windowSize.height / 6 }, 
    { x: windowSize.width / 3, y: -windowSize.height / 6 },  
    { x: 0, y: windowSize.height / 5 }, 
  ] : [
    { x: -windowSize.width / 4, y: -windowSize.height / 4 }, 
    { x: windowSize.width / 4, y: -windowSize.height / 4 },  
    { x: 0, y: windowSize.height / 3 }, 
  ];

  return (
    <div className={`min-h-screen pt-12 pb-24 px-6 flex flex-col items-center justify-center relative transition-all duration-[3000ms] overflow-hidden ${status === 'accepted' ? 'bg-[#080204]' : ''}`}>
      {isOpen && <Confetti width={windowSize.width} height={windowSize.height} recycle={false} numberOfPieces={800} gravity={0.08} colors={['#ffffff', '#fecdd3', '#f43f5e', '#be123c', '#ffd7e0']} />}

      <AnimatePresence mode="wait">
        {status === 'pending' && (
          <motion.div 
            key="proposal"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.3 }}
            className="text-center z-20"
          >
            <motion.h2 className="text-5xl md:text-9xl font-script text-rose-600 mb-12 drop-shadow-2xl px-4">
              Will you be my Valentine?
            </motion.h2>
            <div className="flex flex-col md:flex-row gap-6 md:gap-12 justify-center items-center">
              <motion.button
                whileHover={{ scale: 1.1, boxShadow: "0 0 60px rgba(244,63,94,0.7)" }}
                whileTap={{ scale: 0.9 }}
                onClick={handleYes}
                className="w-56 md:w-auto px-12 py-5 md:px-28 md:py-10 bg-rose-500 text-white rounded-full font-bold shadow-2xl text-xl md:text-4xl hover:bg-rose-600 transition-all duration-500"
              >
                Yes, I Will!
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1, x: [0, -10, 10, -10, 10, 0] }}
                onClick={handleNo}
                className="w-40 md:w-auto px-10 py-3 md:px-16 md:py-6 bg-white/40 text-rose-400 border-2 border-rose-100 rounded-full font-bold shadow-md text-lg md:text-2xl backdrop-blur-xl"
              >
                No
              </motion.button>
            </div>
          </motion.div>
        )}

        {status === 'rejected' && (
          <motion.div 
            key="rejected"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center z-20"
          >
            <div className="text-[10rem] md:text-[18rem] mb-6 animate-pulse select-none">😏</div>
            <h3 className="text-3xl md:text-6xl font-script text-rose-600 mb-10">You know you can't say no...</h3>
            <button onClick={reset} className="text-rose-400 flex items-center gap-4 mx-auto hover:underline font-bold bg-white/20 px-8 py-4 md:px-16 md:py-6 rounded-full backdrop-blur-3xl shadow-2xl transition-all hover:bg-white/40">
              <RefreshCw size={24} /> Let's try that again
            </button>
          </motion.div>
        )}

        {status === 'accepted' && animStage !== 'final' && (
          <motion.div 
            key="accepted-animation" 
            className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden" 
            ref={constraintsRef}
          >
             <div className="fixed inset-0 bg-gradient-to-br from-[#0f0205] via-[#050102] to-[#1a0509] pointer-events-none" />

             <div className="relative w-full h-full flex items-center justify-center z-10">
                {animStage === 'walking' && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-end text-rose-50/80 relative">
                    <motion.div
                      initial={{ x: -windowSize.width / 1.1 }}
                      animate={{ x: -10 }}
                      transition={{ duration: 6, ease: "linear" }}
                      onAnimationComplete={() => setAnimStage('kissing')}
                    >
                      <Stickman isDancing />
                    </motion.div>
                    <motion.div
                      initial={{ x: windowSize.width / 1.1 }}
                      animate={{ x: 10 }}
                      transition={{ duration: 6, ease: "linear" }}
                    >
                      <Stickman isGirl isDancing />
                    </motion.div>
                  </motion.div>
                )}

                {animStage === 'kissing' && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-end text-rose-50/80 relative">
                    <div className="flex gap-1">
                      <Stickman isDancing={false} isKissing />
                      <Stickman isGirl isDancing={false} isKissing />
                    </div>
                    <motion.div 
                       initial={{ opacity: 0, scale: 0, y: 0 }}
                       animate={{ 
                         opacity: [0, 1, 1, 0], 
                         scale: [0, 1.8, 2.5, 0], 
                         y: -150,
                       }}
                       transition={{ duration: 3, times: [0, 0.2, 0.8, 1], ease: "easeOut" }}
                       onAnimationComplete={() => setAnimStage('merging')}
                       className="absolute left-1/2 -translate-x-1/2 text-rose-500 drop-shadow-[0_0_20px_#f43f5e]"
                    >
                       <Heart fill="currentColor" size={50} />
                    </motion.div>
                  </motion.div>
                )}

                {animStage === 'merging' && (
                  <motion.div className="relative flex items-center justify-center">
                    <motion.div
                      initial={{ scale: 1, opacity: 1 }}
                      animate={{ scale: 0, opacity: 0 }}
                      transition={{ duration: 0.6, ease: "backIn" }}
                      className="flex gap-4"
                    >
                       <Stickman isDancing={false} isKissing />
                       <Stickman isGirl isDancing={false} isKissing />
                    </motion.div>
                    <motion.div
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: [0, 1.4, 1], opacity: 1 }}
                      transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
                      onAnimationComplete={() => setAnimStage('ball')}
                      className="absolute inset-0 flex items-center justify-center"
                    >
                       <div className="w-24 h-24 md:w-48 md:h-48 bg-white rounded-full shadow-[0_0_100px_white] flex items-center justify-center" />
                    </motion.div>
                  </motion.div>
                )}

                {animStage === 'ball' && (
                  <motion.div
                    initial={{ scale: 0, rotate: 360 }}
                    animate={{ 
                      scale: [0, 1, 1.3, 0.9, 2.5, 70], 
                      rotate: [360, 0, 15, -15, 0, 0],
                      opacity: [1, 1, 1, 1, 1, 0] 
                    }}
                    transition={{ duration: 3, times: [0, 0.2, 0.4, 0.6, 0.8, 1], ease: "easeInOut" }}
                    onAnimationComplete={() => setAnimStage('exploded')}
                    className="w-32 h-32 md:w-64 md:h-64 bg-white rounded-full shadow-[0_0_150px_white] flex items-center justify-center z-10"
                  >
                    <motion.div 
                       animate={{ scale: [1, 1.3, 1], opacity: [0.8, 1, 0.8] }} 
                       transition={{ duration: 0.5, repeat: Infinity }}
                    >
                      <Heart fill="#f43f5e" size={80} className="drop-shadow-[0_0_20px_#f43f5e]" />
                    </motion.div>
                  </motion.div>
                )}

                {animStage === 'exploded' && (
                  <div className="relative w-full h-full flex flex-col items-center justify-center pt-8">
                    <motion.div 
                       initial={{ opacity: 0, y: -20 }} 
                       animate={{ opacity: 1, y: 0 }} 
                       className="absolute top-[10%] text-center z-[110] px-4"
                    >
                      <h3 className="text-white font-script text-7xl md:text-9xl mb-1 drop-shadow-[0_0_25px_rgba(255,255,255,0.4)]">MY LIFE</h3>
                      <p className="text-rose-400 font-sans text-[10px] md:text-xl tracking-[0.3em] md:tracking-[0.8em] font-black animate-pulse uppercase">Drag fragments to center</p>
                    </motion.div>
                    
                    <motion.div 
                      initial={{ scale: 1.2, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="w-48 h-48 md:w-80 md:h-80 border-4 md:border-8 border-dashed border-white/10 rounded-full flex items-center justify-center relative bg-white/5 backdrop-blur-2xl"
                    >
                      <Heart size={100} className="text-white/5" />
                    </motion.div>

                    {scatterPositions.map((pos, i) => {
                      const isCollected = piecesCollected.includes(i);
                      return (
                        <motion.div
                          key={i}
                          drag={!isCollected}
                          dragConstraints={constraintsRef}
                          dragElastic={0.15}
                          onDrag={(event, info) => {
                             const currentX = pos.x + info.offset.x;
                             const currentY = pos.y + info.offset.y;
                             const dist = Math.sqrt(currentX ** 2 + currentY ** 2);
                             if (dist < snapThreshold) {
                               collectPiece(i);
                             }
                          }}
                          onDragEnd={(event, info) => {
                             const currentX = pos.x + info.offset.x;
                             const currentY = pos.y + info.offset.y;
                             const dist = Math.sqrt(currentX ** 2 + currentY ** 2);
                             if (dist < snapThreshold) {
                               collectPiece(i);
                             }
                          }}
                          initial={pos}
                          animate={isCollected ? { x: 0, y: 0, rotate: 0, scale: 1 } : {}}
                          transition={{ type: "spring", stiffness: 600, damping: 40 }}
                          className={`absolute w-32 h-32 md:w-60 md:h-60 flex items-center justify-center z-30 ${!isCollected ? 'cursor-grab active:cursor-grabbing' : ''}`}
                        >
                          <svg viewBox="0 0 100 100" className={`w-full h-full transition-all duration-500 ${isCollected ? 'text-white fill-white drop-shadow-[0_0_20px_white]' : 'text-rose-200/50 fill-rose-500 hover:fill-rose-400'}`}>
                            <path d={piecePaths[i]} stroke="currentColor" strokeWidth="1.5" />
                          </svg>
                          {isCollected && (
                            <motion.div 
                              initial={{ scale: 0.5, opacity: 1 }} 
                              animate={{ scale: 3, opacity: 0 }} 
                              className="absolute inset-0 bg-white rounded-full blur-2xl z-[-1]" 
                            />
                          )}
                        </motion.div>
                      );
                    })}
                  </div>
                )}

                {/* Cinematic Intermediate Messages */}
                {['message1', 'message2', 'message3'].includes(animStage) && (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }} 
                    animate={{ opacity: 1, scale: 1 }} 
                    exit={{ opacity: 0, scale: 1.1 }}
                    className="flex flex-col items-center justify-center text-center px-6 z-[120]"
                  >
                    <motion.h2 className="text-white font-serif italic text-4xl md:text-7xl leading-tight drop-shadow-[0_0_30px_rgba(255,255,255,0.4)]">
                      {animStage === 'message1' && "MY LIFE ISN'T COMPLETE YET"}
                      {animStage === 'message2' && "IT'S ALWAYS INCOMPLETE WITHOUT YOU"}
                      {animStage === 'message3' && "KNOW YOUR WORTH IN MY LIFE"}
                    </motion.h2>
                    <motion.div 
                       animate={{ opacity: [0.2, 1, 0.2] }} 
                       transition={{ duration: 2, repeat: Infinity }}
                       className="mt-12"
                    >
                       <Heart fill="#f43f5e" size={40} className="drop-shadow-[0_0_15px_#f43f5e]" />
                    </motion.div>
                  </motion.div>
                )}

                {animStage === 'missing-piece' && (
                   <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center justify-center z-50 w-full px-4">
                      <motion.div 
                         initial={{ scale: 0.8, opacity: 0 }}
                         animate={{ scale: 1, opacity: 1 }}
                         transition={{ duration: 1.2, ease: "easeOut" }}
                         className="mb-8 md:mb-20 text-center"
                      >
                         <h2 className="text-white font-script text-4xl md:text-9xl mb-4 drop-shadow-[0_0_25px_#f43f5e] leading-tight">Complete my soul</h2>
                         <motion.div 
                           animate={{ scale: [1, 1.1, 1], opacity: [0.6, 1, 0.6] }}
                           transition={{ duration: 2, repeat: Infinity }}
                           className="flex items-center justify-center gap-3 text-rose-400 font-sans font-bold text-sm md:text-3xl uppercase tracking-widest"
                         >
                            <Fingerprint size={isMobile ? 24 : 48} className="text-rose-500 animate-pulse" /> Touch to finish my life
                         </motion.div>
                      </motion.div>

                      <div className="relative w-48 h-48 md:w-80 md:h-80 flex items-center justify-center">
                         {[0, 1, 2].map(i => (
                            <svg key={i} viewBox="0 0 100 100" className="absolute inset-0 w-full h-full text-white fill-white drop-shadow-[0_0_15px_white]">
                               <path d={piecePaths[i]} />
                            </svg>
                         ))}
                         
                         <motion.div
                            onPointerDown={() => setAnimStage('heart-zoom')}
                            className="absolute inset-0 w-full h-full cursor-pointer z-[60] flex items-center justify-center overflow-hidden"
                            style={{ clipPath: `path("${piecePaths[3]}")` }}
                         >
                            <motion.div 
                              className="w-full h-full bg-rose-500/20 hover:bg-rose-500/50 border-2 border-dashed border-rose-500/40 flex items-center justify-center transition-colors"
                              animate={{ opacity: [0.3, 0.6, 0.3] }}
                              transition={{ duration: 1.5, repeat: Infinity }}
                            >
                               <Sparkles className="text-rose-200 animate-pulse" size={isMobile ? 32 : 60} />
                            </motion.div>
                         </motion.div>
                      </div>
                   </motion.div>
                )}

                {animStage === 'heart-zoom' && (
                  <div className="fixed inset-0 flex items-center justify-center bg-transparent z-[200] overflow-hidden">
                    <motion.div
                      initial={{ scale: 0.1, opacity: 1 }}
                      animate={{ scale: 600, opacity: [1, 1, 0] }}
                      transition={{ duration: 3, ease: [0.8, 0, 0.1, 1], times: [0, 0.7, 1] }}
                      onAnimationComplete={() => setAnimStage('final')}
                    >
                      <Heart fill="#f43f5e" size={140} className="shadow-[0_0_200px_#f43f5e]" />
                    </motion.div>
                  </div>
                )}
             </div>
          </motion.div>
        )}

        {animStage === 'final' && (
          <motion.div 
            key="final-card"
            initial={{ opacity: 0, scale: 0.7, y: 200 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: "spring", damping: 20, stiffness: 50, delay: 0.3 }}
            className="w-full flex flex-col items-center z-[250] px-4"
          >
            <div className="relative w-full max-w-4xl mx-auto">
              <AnimatePresence mode="wait">
                {!isOpen ? (
                  <motion.div key="closed" className="w-full">
                    <motion.button
                      onClick={() => setIsOpen(true)}
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      className="w-full aspect-video md:aspect-[16/9] bg-gradient-to-br from-rose-800 via-rose-900 to-[#1a0509] rounded-[1.5rem] md:rounded-[6rem] shadow-[0_40px_100px_rgba(0,0,0,0.8)] flex flex-col items-center justify-center text-white cursor-pointer relative overflow-hidden border-2 md:border-[12px] border-white/10 group"
                    >
                      <motion.div 
                        animate={{ scale: [1, 1.2, 1], y: [0, -10, 0] }} 
                        transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
                      >
                         <Gift size={isMobile ? 80 : 180} className="mb-4 md:mb-10 text-rose-50" />
                      </motion.div>
                      <span className="font-serif text-2xl md:text-8xl font-bold tracking-tight">Open the Surprise</span>
                    </motion.button>
                  </motion.div>
                ) : (
                  <motion.div
                    key="open"
                    initial={{ rotateX: 90, opacity: 0, scale: 0.8 }}
                    animate={{ rotateX: 0, opacity: 1, scale: 1 }}
                    exit={{ rotateX: -90, opacity: 0 }}
                    className="w-full bg-[#fffcf0] rounded-[1.5rem] md:rounded-[6rem] shadow-[0_60px_150px_rgba(0,0,0,0.5)] p-6 md:p-24 relative min-h-[450px] md:min-h-[750px] flex flex-col items-center text-center overflow-hidden border border-rose-100"
                  >
                    <button 
                      onClick={() => setIsOpen(false)} 
                      className="absolute top-4 right-4 md:top-12 md:right-12 text-rose-300 hover:text-rose-600 p-2"
                    >
                      <X size={28} />
                    </button>
                    
                    <div className="mb-8 md:mb-16">
                      <motion.div 
                         animate={{ scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }} 
                         transition={{ duration: 1.5, repeat: Infinity }} 
                         className="w-16 h-16 md:w-32 md:h-32 bg-rose-50 rounded-full flex items-center justify-center text-rose-600"
                      >
                         <Heart fill="currentColor" size={isMobile ? 32 : 64} />
                      </motion.div>
                    </div>

                    {isEditing ? (
                      <div className="w-full flex-1 flex flex-col gap-4 md:gap-10">
                        <textarea
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          className="w-full flex-1 p-4 md:p-12 rounded-[1rem] md:rounded-[2rem] border-2 border-rose-50 focus:border-rose-400 focus:outline-none resize-none font-serif text-lg md:text-4xl text-gray-800 bg-white"
                          placeholder="Tell her how much she means to you..."
                        />
                        <button 
                           onClick={handleSave} 
                           className="w-full py-4 md:py-6 bg-rose-600 text-white rounded-[1rem] md:rounded-[1.5rem] font-bold shadow-xl active:scale-95 text-lg md:text-3xl"
                        >
                          <Send size={20} className="inline mr-2 md:mr-4" /> Seal My Promise
                        </button>
                      </div>
                    ) : (
                      <div className="flex-1 flex flex-col justify-center items-center w-full">
                        <h3 className="font-script text-4xl md:text-[10rem] text-rose-600 mb-6 md:mb-16">To My Forever,</h3>
                        <p className="font-serif text-lg md:text-5xl text-gray-900 italic leading-relaxed whitespace-pre-wrap max-w-4xl px-2">
                          {message}
                        </p>
                        <div className="mt-8 md:mt-24 pt-6 border-t border-rose-100 w-full flex flex-col items-center">
                           <span className="text-sm font-script text-3xl md:text-8xl text-rose-500">Yours Entirely, Through All Time</span>
                        </div>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="mt-6 flex flex-col items-center">
                  <motion.button 
                      onClick={() => setIsEditing(!isEditing)}
                      className="flex items-center gap-2 px-6 py-2 rounded-full font-bold bg-white/10 text-white border border-white/20 backdrop-blur-xl text-base"
                  >
                      {isEditing ? <X size={18} /> : <Edit3 size={18} />}
                      <span>{isEditing ? 'Cancel Edit' : 'Edit My Secret Note'}</span>
                  </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Surprise;