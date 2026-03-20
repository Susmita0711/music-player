import { motion, AnimatePresence } from 'motion/react';
import { usePlayer } from '../context/PlayerContext';
import { Play, Pause, SkipBack, SkipForward, Volume2, ListMusic } from 'lucide-react';
import { useState } from 'react';
import { QueuePanel } from './QueuePanel';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function MiniPlayer() {
  const { currentSong, isPlaying, togglePlay, nextSong, previousSong, volume, setVolume, progress } = usePlayer();
  const [showQueue, setShowQueue] = useState(false);

  if (!currentSong) return null;

  return (
    <>
      <motion.div
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        className="fixed bottom-24 left-0 right-0 z-40 px-6"
      >
        <div className="max-w-6xl mx-auto bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl p-4 shadow-2xl">
          {/* Progress bar */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-white/10 rounded-t-2xl overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-amber-400 to-orange-500"
              style={{ width: `${progress}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>

          <div className="flex items-center gap-4">
            {/* Album Art & Info */}
            <div className="flex items-center gap-3 flex-1 min-w-0">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="relative w-14 h-14 rounded-lg overflow-hidden flex-shrink-0"
              >
                <ImageWithFallback
                  src={currentSong.coverArt}
                  alt={currentSong.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              </motion.div>

              <div className="min-w-0 flex-1">
                <p className="text-sm truncate text-white">{currentSong.title}</p>
                <p className="text-xs text-white/60 truncate">{currentSong.artist}</p>
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center gap-2">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={previousSong}
                className="p-2 rounded-full hover:bg-white/10 transition-colors"
              >
                <SkipBack className="w-5 h-5 text-white/70" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={togglePlay}
                className="p-3 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 shadow-lg shadow-amber-500/30"
              >
                {isPlaying ? (
                  <Pause className="w-5 h-5 text-black fill-black" />
                ) : (
                  <Play className="w-5 h-5 text-black fill-black" />
                )}
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={nextSong}
                className="p-2 rounded-full hover:bg-white/10 transition-colors"
              >
                <SkipForward className="w-5 h-5 text-white/70" />
              </motion.button>
            </div>

            {/* Volume & Queue */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Volume2 className="w-4 h-4 text-white/60" />
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={volume}
                  onChange={(e) => setVolume(Number(e.target.value))}
                  className="w-20 h-1 bg-white/20 rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-amber-400"
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setShowQueue(!showQueue)}
                className="p-2 rounded-full hover:bg-white/10 transition-colors"
              >
                <ListMusic className={`w-5 h-5 ${showQueue ? 'text-amber-400' : 'text-white/70'}`} />
              </motion.button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Queue Panel */}
      <AnimatePresence>
        {showQueue && <QueuePanel onClose={() => setShowQueue(false)} />}
      </AnimatePresence>
    </>
  );
}
