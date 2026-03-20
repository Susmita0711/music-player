import { motion } from 'motion/react';
import { useState, useRef, useEffect } from 'react';

interface MoodDialProps {
  onEnergyChange: (range: [number, number]) => void;
}

export function MoodDial({ onEnergyChange }: MoodDialProps) {
  const [angle, setAngle] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const dialRef = useRef<HTMLDivElement>(null);

  const energy = Math.round(((angle + 180) / 360) * 100);
  const energyRange: [number, number] = [Math.max(0, energy - 20), Math.min(100, energy + 20)];

  useEffect(() => {
    onEnergyChange(energyRange);
  }, [energy]);

  const handleMouseDown = () => {
    setIsDragging(true);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging || !dialRef.current) return;

    const rect = dialRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const deltaX = e.clientX - centerX;
    const deltaY = e.clientY - centerY;

    const newAngle = Math.atan2(deltaY, deltaX) * (180 / Math.PI);
    setAngle(newAngle);
  };

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDragging]);

  const getMoodLabel = (energy: number) => {
    if (energy < 20) return 'Peaceful';
    if (energy < 40) return 'Chill';
    if (energy < 60) return 'Balanced';
    if (energy < 80) return 'Energetic';
    return 'Intense';
  };

  const getGradientColor = (energy: number) => {
    if (energy < 20) return 'from-green-500 to-teal-500';
    if (energy < 40) return 'from-cyan-500 to-blue-500';
    if (energy < 60) return 'from-amber-400 to-orange-500';
    if (energy < 80) return 'from-orange-500 to-pink-500';
    return 'from-pink-500 to-red-500';
  };

  return (
    <div className="flex items-center gap-12 bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8">
      {/* Dial */}
      <div className="relative">
        <div
          ref={dialRef}
          className="relative w-48 h-48 rounded-full bg-gradient-to-br from-white/10 to-white/5 border border-white/20 shadow-2xl cursor-pointer"
          onMouseDown={handleMouseDown}
        >
          {/* Energy arc */}
          <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 200 200">
            <circle
              cx="100"
              cy="100"
              r="85"
              fill="none"
              stroke="rgba(255, 255, 255, 0.1)"
              strokeWidth="8"
            />
            <motion.circle
              cx="100"
              cy="100"
              r="85"
              fill="none"
              stroke="url(#energyGradient)"
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={`${(energy / 100) * 534} 534`}
              initial={false}
              animate={{ strokeDasharray: `${(energy / 100) * 534} 534` }}
              transition={{ duration: 0.3 }}
            />
            <defs>
              <linearGradient id="energyGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ffbf69" />
                <stop offset="100%" stopColor="#ff8e53" />
              </linearGradient>
            </defs>
          </svg>

          {/* Center display */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <motion.div
              animate={{ scale: isDragging ? 1.1 : 1 }}
              className="text-center"
            >
              <div className="text-4xl text-white mb-1">{energy}</div>
              <div className="text-sm text-white/60">Energy</div>
            </motion.div>
          </div>

          {/* Draggable handle */}
          <motion.div
            className="absolute top-1/2 left-1/2 w-full h-full"
            style={{
              rotate: angle,
            }}
            animate={{ rotate: angle }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          >
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
              <motion.div
                whileHover={{ scale: 1.2 }}
                className={`w-6 h-6 rounded-full bg-gradient-to-br ${getGradientColor(energy)} shadow-lg shadow-amber-500/50 border-2 border-white/20 cursor-grab active:cursor-grabbing`}
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Info */}
      <div className="flex-1 space-y-4">
        <div>
          <h3 className="text-2xl text-white mb-2">Mood Dial</h3>
          <p className="text-white/60">
            Rotate the dial to filter music by energy level. Discover tracks that match your vibe.
          </p>
        </div>

        <div className="flex items-center gap-4">
          <div className={`px-4 py-2 rounded-full bg-gradient-to-br ${getGradientColor(energy)} text-white text-sm`}>
            {getMoodLabel(energy)}
          </div>
          <div className="text-sm text-white/60">
            {energyRange[0]}-{energyRange[1]}% energy range
          </div>
        </div>

        {/* Visual indicators */}
        <div className="flex gap-2">
          {[0, 25, 50, 75, 100].map((value) => (
            <div
              key={value}
              className={`flex-1 h-2 rounded-full transition-all duration-300 ${
                energy >= value - 10 && energy <= value + 10
                  ? 'bg-gradient-to-r from-amber-400 to-orange-500'
                  : 'bg-white/10'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
