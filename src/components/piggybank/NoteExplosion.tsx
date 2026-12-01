import { motion, AnimatePresence } from 'framer-motion';
import { useMemo } from 'react';
import { NOTE_COLORS, type NoteColor } from '../../types';

interface Props {
  active: boolean;
  color: NoteColor;
}

export default function NoteExplosion({ active, color }: Props) {
  const particles = useMemo(() => {
    return Array.from({ length: 20 }, (_, i) => {
      const angle = (i / 20) * Math.PI * 2;
      const distance = 60 + Math.random() * 80;
      return {
        id: i,
        x: Math.cos(angle) * distance,
        y: Math.sin(angle) * distance - 20,
        size: 3 + Math.random() * 6,
        delay: Math.random() * 0.15,
        isCircle: Math.random() > 0.5,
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
              initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
              animate={{
                x: p.x,
                y: p.y,
                scale: 0,
                opacity: 0,
              }}
              exit={{ opacity: 0 }}
              transition={{
                duration: 0.8,
                delay: p.delay,
                ease: 'easeOut',
              }}
              className={p.isCircle ? 'rounded-full' : 'rotate-45'}
              style={{
                position: 'absolute',
                width: p.size,
                height: p.size,
                backgroundColor: baseColor,
                boxShadow: `0 0 6px ${baseColor}80`,
              }}
            />
          ))}
          {/* Central flash */}
          <motion.div
            initial={{ scale: 0, opacity: 0.8 }}
            animate={{ scale: 3, opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="absolute w-8 h-8 rounded-full"
            style={{ background: `radial-gradient(circle, ${baseColor}60, transparent)` }}
          />
        </div>
      )}
    </AnimatePresence>
  );
}
