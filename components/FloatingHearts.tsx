import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const FloatingHearts: React.FC = () => {
  const [hearts, setHearts] = useState<number[]>([]);

  useEffect(() => {
    // Initialize a set of hearts
    const initialHearts = Array.from({ length: 20 }, (_, i) => i);
    setHearts(initialHearts);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {hearts.map((i) => (
        <motion.div
          key={i}
          className="absolute text-rose-200 opacity-30 select-none"
          initial={{
            y: "110vh",
            x: Math.random() * 100 + "vw",
            scale: Math.random() * 0.5 + 0.5,
            rotate: 0,
          }}
          animate={{
            y: "-10vh",
            rotate: 360,
          }}
          transition={{
            duration: Math.random() * 10 + 10, // Slow float between 10-20s
            repeat: Infinity,
            ease: "linear",
            delay: Math.random() * 10,
          }}
          style={{
            fontSize: `${Math.random() * 2 + 1}rem`,
          }}
        >
          ♥
        </motion.div>
      ))}
    </div>
  );
};

export default FloatingHearts;