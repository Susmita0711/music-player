import { motion } from 'motion/react';
import { ReactNode } from 'react';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  gradient?: string;
}

export function GlassCard({ children, className = '', hover = true, gradient }: GlassCardProps) {
  return (
    <motion.div
      whileHover={hover ? { y: -4, scale: 1.02 } : {}}
      className={`
        bg-white/5 backdrop-blur-xl border border-white/10 
        rounded-2xl overflow-hidden
        transition-all duration-300
        ${hover ? 'hover:border-amber-400/50 hover:shadow-2xl hover:shadow-amber-500/10' : ''}
        ${className}
      `}
      style={
        gradient
          ? {
              background: `linear-gradient(135deg, ${gradient}, rgba(18, 18, 24, 0.6))`,
            }
          : {}
      }
    >
      {children}
    </motion.div>
  );
}
