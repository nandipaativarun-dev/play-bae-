import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  CardVector,
  DiceVector,
  MeepleVector,
  PaintBrushVector,
  PizzaSliceVector,
} from './GameVectors';

interface PreloaderProps {
  onComplete: () => void;
}

const MESSAGES = [
  'SHUFFLING 250+ BOARD GAMES...',
  'MIXING CERAMIC STUDIO PAINTS...',
  'FIRING UP THE STONE OVEN...',
];

const CONFETTI = [
  { x: -110, y: -90, color: '#ffd750', size: 'w-3 h-3' },
  { x: 120, y: -80, color: '#ffffff', size: 'w-4 h-4' },
  { x: -140, y: 15, color: '#60a905', size: 'w-3 h-3' },
  { x: 145, y: 30, color: '#ffd750', size: 'w-4 h-4' },
  { x: -75, y: 105, color: '#ffffff', size: 'w-3 h-3' },
  { x: 85, y: 110, color: '#60a905', size: 'w-3.5 h-3.5' },
  { x: 0, y: -135, color: '#ffd750', size: 'w-3.5 h-3.5' },
];

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [msgIndex, setMsgIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setProgress(100);
      const t = setTimeout(() => {
        setVisible(false);
        onComplete();
      }, 250);
      return () => clearTimeout(t);
    }

    const start = performance.now();
    const duration = 1550;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (pct > 33 && pct <= 66) setMsgIndex(1);
      if (pct > 66) setMsgIndex(2);

      if (elapsed < duration) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setVisible(false);
          setTimeout(onComplete, 420);
        }, 180);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete]);

  const handleSkip = () => {
    setProgress(100);
    setVisible(false);
    onComplete();
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: '-105%' }}
          transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
          role="dialog"
          aria-modal="true"
          aria-label="Loading Play Bae Cafe"
          className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-[#f91814] overflow-hidden select-none"
        >
          {/* Ambient radial glow */}
          <div
            className="absolute inset-0 pointer-events-none opacity-35"
            style={{
              background:
                'radial-gradient(circle at 50% 45%, #ffd750 0%, rgba(249,24,20,0) 58%)',
            }}
          />

          {/* Skip control */}
          <button
            type="button"
            onClick={handleSkip}
            className="absolute top-5 right-5 z-30 px-4 py-1.5 rounded-full bg-white/15 hover:bg-white/25 text-white text-sm tracking-wider uppercase font-mouse-memoirs transition-colors cursor-pointer"
          >
            Skip
          </button>

          {/* Stacked tabletop pieces */}
          <div className="relative w-64 h-64 sm:w-80 sm:h-80 flex items-center justify-center z-20">
            {CONFETTI.map((dot, idx) => (
              <motion.span
                key={idx}
                initial={{ opacity: 0, scale: 0, x: 0, y: 0 }}
                animate={{ opacity: 1, scale: 1, x: dot.x, y: dot.y }}
                transition={{
                  delay: 0.15 + idx * 0.06,
                  type: 'spring',
                  stiffness: 220,
                  damping: 14,
                }}
                className={`absolute rounded-full ${dot.size}`}
                style={{ backgroundColor: dot.color }}
              />
            ))}

            {/* Base game board plate */}
            <motion.div
              initial={{ y: -140, opacity: 0, scale: 0.8 }}
              animate={{ y: 58, opacity: 1, scale: 1 }}
              transition={{ delay: 0.05, type: 'spring', stiffness: 260, damping: 18 }}
              className="absolute"
            >
              <div className="w-52 h-14 rounded-2xl bg-[#f5e3cd] border-4 border-[#1b1b1b] shadow-lg flex items-center justify-around px-4">
                <span className="w-4 h-4 rounded-full bg-[#f91814]" />
                <span className="w-4 h-4 rounded-full bg-[#ffd750]" />
                <span className="w-4 h-4 rounded-full bg-[#60a905]" />
                <span className="w-4 h-4 rounded-full bg-[#1b1b1b]" />
              </div>
            </motion.div>

            {/* Playing Cards */}
            <motion.div
              initial={{ y: -160, opacity: 0, rotate: -18 }}
              animate={{ y: 12, x: -34, opacity: 1, rotate: -10 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 250, damping: 16 }}
              className="absolute"
            >
              <CardVector className="w-24 h-24 sm:w-28 sm:h-28" />
            </motion.div>

            {/* Pizza Slice */}
            <motion.div
              initial={{ y: -180, opacity: 0, rotate: 24 }}
              animate={{ y: 10, x: 34, opacity: 1, rotate: 12 }}
              transition={{ delay: 0.34, type: 'spring', stiffness: 250, damping: 16 }}
              className="absolute"
            >
              <PizzaSliceVector className="w-24 h-24 sm:w-28 sm:h-28" />
            </motion.div>

            {/* Meeple */}
            <motion.div
              initial={{ y: -190, opacity: 0, scale: 0.6 }}
              animate={{ y: -28, x: -18, opacity: 1, scale: 1 }}
              transition={{ delay: 0.48, type: 'spring', stiffness: 280, damping: 15 }}
              className="absolute"
            >
              <MeepleVector color="#ffd750" className="w-20 h-20 sm:w-24 sm:h-24" />
            </motion.div>

            {/* Paintbrush */}
            <motion.div
              initial={{ y: -200, opacity: 0, rotate: -30 }}
              animate={{ y: -38, x: 32, opacity: 1, rotate: 8 }}
              transition={{ delay: 0.6, type: 'spring', stiffness: 270, damping: 15 }}
              className="absolute"
            >
              <PaintBrushVector className="w-20 h-20 sm:w-24 sm:h-24" />
            </motion.div>

            {/* Top Dice */}
            <motion.div
              initial={{ y: -220, opacity: 0, rotate: 45 }}
              animate={{ y: -74, x: 0, opacity: 1, rotate: -12 }}
              transition={{ delay: 0.72, type: 'spring', stiffness: 300, damping: 14 }}
              className="absolute"
            >
              <DiceVector color="#4c0016" className="w-16 h-16 sm:w-20 sm:h-20" />
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="mt-6 text-center px-6 z-20"
          >
            <p className="font-modak text-3xl sm:text-5xl text-[#ffd750] tracking-wide">
              PLAY BAE CAFE
            </p>
            <p
              className="font-mouse-memoirs text-xl sm:text-3xl text-white/95 tracking-wider uppercase mt-2"
              aria-live="polite"
            >
              {MESSAGES[msgIndex]}
            </p>
          </motion.div>

          {/* Bottom progress bar */}
          <div
            className="w-full absolute bottom-0 left-0 h-3 sm:h-4 bg-white/20 overflow-hidden"
            role="progressbar"
            aria-label="Loading progress"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progress}
          >
            <div
              className="h-full bg-[#ffd750] transition-all duration-75"
              style={{ width: `${progress}%` }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
