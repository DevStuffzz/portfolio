// src/components/LandingPage.tsx
import React, { useEffect, useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const [typedText, setTypedText] = useState('');
  const fullText = 'Hi, I’m';

  // === TYPEWRITER ===
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setTypedText(fullText.slice(0, i + 1));
      i++;
      if (i === fullText.length) clearInterval(interval);
    }, 150);
    return () => clearInterval(interval);
  }, []);

  // === RANDOMIZED BLOBS ===
  const blobs = useMemo(
    () =>
      Array.from({ length: 12 }).map(() => ({
        size: 20 + Math.random() * 40, // rem
       color: [
  'rgba(168,85,247,0.12)',  // violet-500
  'rgba(192,132,252,0.1)',  // purple-400
  'rgba(233,132,252,0.1)',  // fuchsia-pink
  'rgba(147,51,234,0.15)',  // deep purple
][Math.floor(Math.random() * 4)],

        xStart: Math.random() * 100,
        drift: (Math.random() - 0.5) * 40,
        duration: 15 + Math.random() * 25,
        delay: Math.random() * 10,
      })),
    []
  );

  return (
    <motion.div
      className="relative h-screen flex flex-col justify-center items-center bg-gray-950 overflow-hidden text-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 2 }}
    >
      {/* === BACKGROUND GRADIENT === */}
      <div className="absolute inset-0 bg-gradient-to-tr from-gray-900 via-cyan-900/20 to-gray-950" />

     // === RISING BLOBS ===
{blobs.map((b, i) => (
  <motion.div
    key={i}
    className="absolute rounded-full mix-blend-screen blur-3xl"
    style={{
      width: `${b.size}rem`,
      height: `${b.size}rem`,
      backgroundColor: b.color,
      left: `${b.xStart}%`,
      bottom: `-20rem`,
    }}
    animate={{
      y: ['100vh', '-40rem'],
      x: [b.xStart + b.drift, b.xStart - b.drift],
      opacity: [0, 0.6, 0],
    }}
    transition={{
      duration: b.duration,
      repeat: Infinity,
      ease: 'easeInOut',
      delay: 0, // <<< start immediately
    }}
  />
))}


      {/* === RISING PARTICLES (FULL SCREEN) === */}
      {Array.from({ length: 40 }).map((_, i) => (
        <motion.span
          key={i}
          className="absolute w-1 h-1 bg-cyan-400/50 rounded-full"
          initial={{
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            opacity: Math.random() * 0.6,
          }}
          animate={{
            y: [-100, window.innerHeight + 100],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: 8 + Math.random() * 6,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: Math.random() * 3,
          }}
          style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`,
          }}
        />
      ))}

      {/* === CONTENT === */}
      <div className="relative z-10 px-6">
        {/* Typewriter */}
        <motion.h2
          key={typedText}
          className="text-4xl sm:text-5xl font-medium text-cyan-400/80 mb-4 drop-shadow-sm"
        >
          {typedText}
        </motion.h2>

        {/* Name */}
        {typedText === fullText && (
          <motion.h1
            initial={{ y: 60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 100, delay: 0.3 }}
            className="text-6xl sm:text-7xl md:text-8xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-sky-300 to-teal-400 drop-shadow-md"
          >
            Corey Beaver
          </motion.h1>
        )}

        {/* Subtitle */}
        {typedText === fullText && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="text-gray-400 text-lg sm:text-xl mt-6 mb-8"
          >
            Game Developer • Fullstack Developer
          </motion.p>
        )}

        {/* CTA */}
        {typedText === fullText && (
          <motion.button
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4, duration: 0.5 }}
            onClick={() => navigate('/portfolio')}
            className="px-10 py-4 border-2 border-cyan-400/60 text-cyan-300/90 rounded-xl font-semibold text-lg hover:text-gray-900 hover:bg-cyan-400 hover:shadow-cyan-400/40 hover:shadow-lg transition-all duration-300"
          >
            View Portfolio
          </motion.button>
        )}
      </div>

      {/* === VIGNETTE OVERLAY === */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-gray-950 pointer-events-none" />
    </motion.div>
  );
};

export default LandingPage;
