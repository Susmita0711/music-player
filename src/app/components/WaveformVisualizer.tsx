import { motion } from 'motion/react';
import { usePlayer } from '../context/PlayerContext';

export function WaveformVisualizer({ barCount = 60, className = '' }: { barCount?: number; className?: string }) {
  const { isPlaying } = usePlayer();

  if (!isPlaying) return null;

  return (
    <div className={`flex items-center justify-center gap-0.5 ${className}`}>
      {Array.from({ length: barCount }).map((_, i) => (
        <motion.div
          key={i}
          className="w-1 bg-gradient-to-t from-amber-400 via-orange-500 to-pink-500 rounded-full"
          animate={{
            height: isPlaying
              ? [`${Math.random() * 20 + 10}%`, `${Math.random() * 80 + 20}%`, `${Math.random() * 20 + 10}%`]
              : '10%',
          }}
          transition={{
            duration: 0.4 + Math.random() * 0.4,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: i * 0.02,
          }}
        />
      ))}
    </div>
  );
}
