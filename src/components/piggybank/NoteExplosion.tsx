import { motion, AnimatePresence } from 'framer-motion';
import { useMemo } from 'react';
import { NOTE_COLORS, type NoteColor } from '../../types';

interface Props {
  active: boolean;
  color: NoteColor;
}

export default function NoteExplosion({ active, color }: Props) {
  const particles = useMemo(() => {
    return Array.from({ length: 24 }, (_, i) => {
      const angle = (i / 24) * Math.PI * 2 + (Math.random() - 0.5) * 0.3;
      const distance = 50 + Math.random() * 100;
      return {
        id: i,
        x: Math.cos(angle) * distance,
        y: Math.sin(angle) * distance - 30,
        size: 2 + Math.random() * 7,
        delay: Math.random() * 0.2,
        shape: i % 3, // 0 = circle, 1 = square, 2 = star-like
        rotation: Math.random() * 360,
      };
    });
  }, []);

  const baseColor = NOTE_COLORS[color];

  return (
    <AnimatePresence>
      {active && (
        <div className="absolute inset-0 pointer-events-none flex items-center justify-center z-30">
          {particles.map((p) => (
            <motion.div
              key={p.id}
              initial={{ x: 0, y: 0, scale: 1, opacity: 1, rotate: 0 }}
              animate={{
                x: p.x,
                y: p.y,
                scale: 0,
                opacity: 0,
                rotate: p.rotation,
              }}
              exit={{ opacity: 0 }}
              transition={{
                duration: 0.9,
                delay: p.delay,
                ease: 'easeOut',
              }}
              className={p.shape === 0 ? 'rounded-full' : p.shape === 1 ? 'rotate-45' : 'rounded-sm'}
              style={{
                position: 'absolute',
                width: p.size,
                height: p.size,
                backgroundColor: baseColor,
                boxShadow: `0 0 8px ${baseColor}80`,
              }}
            />
          ))}
          {/* Central flash */}
          <motion.div
            initial={{ scale: 0, opacity: 0.7 }}
            animate={{ scale: 4, opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="absolute w-8 h-8 rounded-full"
            style={{ background: `radial-gradient(circle, ${baseColor}50, transparent)` }}
          />
          {/* Secondary ring */}
          <motion.div
            initial={{ scale: 0.5, opacity: 0.4 }}
            animate={{ scale: 3, opacity: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="absolute w-6 h-6 rounded-full"
            style={{ border: `1px solid ${baseColor}40` }}
          />
        </div>
      )}
    </AnimatePresence>
  );
}
