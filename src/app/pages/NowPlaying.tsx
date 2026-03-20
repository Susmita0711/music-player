import { motion, AnimatePresence } from 'motion/react';
import { usePlayer } from '../context/PlayerContext';
import { Play, Pause, SkipBack, SkipForward, Heart, Share2, MoreHorizontal, Shuffle, Repeat } from 'lucide-react';
import { useState, useEffect } from 'react';
import { formatDuration } from '../data/mockData';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function NowPlaying() {
  const { currentSong, isPlaying, togglePlay, nextSong, previousSong, progress, setProgress } = usePlayer();
  const [isLiked, setIsLiked] = useState(false);
  const [showLyrics, setShowLyrics] = useState(false);

  if (!currentSong) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-white/60">No song playing</p>
      </div>
    );
  }

  const currentTime = (progress / 100) * currentSong.duration;
  const remainingTime = currentSong.duration - currentTime;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen relative overflow-hidden"
    >
      {/* Adaptive background */}
      <div
        className="absolute inset-0 transition-all duration-1000"
        style={{
          background: `radial-gradient(circle at 30% 50%, ${currentSong.color}40, transparent 70%), radial-gradient(circle at 70% 50%, ${currentSong.color}20, transparent 70%)`,
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black" />

      {/* Blur wipe transition effect */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSong.id}
          initial={{ x: '100%', filter: 'blur(20px)' }}
          animate={{ x: 0, filter: 'blur(0px)' }}
          exit={{ x: '-100%', filter: 'blur(20px)' }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
          className="absolute inset-0"
        />
      </AnimatePresence>

      {/* Content */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center p-8 pt-20">
        <div className="max-w-2xl w-full space-y-8">
          {/* Album Art */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            className="relative mx-auto w-full max-w-md aspect-square"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-white/5 rounded-3xl blur-2xl" />
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-white/10">
              <ImageWithFallback
                src={currentSong.coverArt}
                alt={currentSong.title}
                className="w-full h-full object-cover"
              />
              
              {/* Animated glow */}
              <motion.div
                animate={{
                  opacity: isPlaying ? [0.5, 0.8, 0.5] : 0.3,
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"
              />

              {/* Lyrics overlay */}
              <AnimatePresence>
                {showLyrics && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-black/90 backdrop-blur-md flex items-center justify-center p-8"
                  >
                    <div className="text-center space-y-4">
                      <p className="text-2xl text-white/90 leading-relaxed">
                        "Music gives a soul to the universe,<br />
                        wings to the mind,<br />
                        flight to the imagination..."
                      </p>
                      <p className="text-sm text-white/50">— Plato</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Song Info */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-center space-y-2"
          >
            <h1 className="text-4xl text-white">{currentSong.title}</h1>
            <p className="text-xl text-white/60">{currentSong.artist}</p>
            <p className="text-sm text-white/40">{currentSong.album} • {currentSong.year}</p>
          </motion.div>

          {/* Progress Bar */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="space-y-2"
          >
            <div className="relative h-2 bg-white/10 rounded-full overflow-hidden cursor-pointer group">
              <motion.div
                className="absolute inset-y-0 left-0 bg-gradient-to-r from-amber-400 to-orange-500 rounded-full"
                style={{ width: `${progress}%` }}
              />
              
              {/* Scrubber handle */}
              <motion.div
                className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ left: `${progress}%`, x: '-50%' }}
              />

              {/* Click to seek */}
              <input
                type="range"
                min="0"
                max="100"
                value={progress}
                onChange={(e) => setProgress(Number(e.target.value))}
                className="absolute inset-0 w-full opacity-0 cursor-pointer"
              />
            </div>

            <div className="flex justify-between text-xs text-white/50">
              <span>{formatDuration(Math.floor(currentTime))}</span>
              <span>-{formatDuration(Math.floor(remainingTime))}</span>
            </div>
          </motion.div>

          {/* Controls */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="flex items-center justify-center gap-6"
          >
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="p-3 text-white/60 hover:text-white transition-colors"
            >
              <Shuffle className="w-5 h-5" />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={previousSong}
              className="p-4 text-white/80 hover:text-white transition-colors"
            >
              <SkipBack className="w-7 h-7 fill-current" />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={togglePlay}
              className="w-20 h-20 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-2xl shadow-amber-500/50"
            >
              {isPlaying ? (
                <Pause className="w-9 h-9 text-black fill-black" />
              ) : (
                <Play className="w-9 h-9 text-black fill-black ml-1" />
              )}
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={nextSong}
              className="p-4 text-white/80 hover:text-white transition-colors"
            >
              <SkipForward className="w-7 h-7 fill-current" />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="p-3 text-white/60 hover:text-white transition-colors"
            >
              <Repeat className="w-5 h-5" />
            </motion.button>
          </motion.div>

          {/* Actions */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="flex items-center justify-center gap-8"
          >
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsLiked(!isLiked)}
              className="p-3"
            >
              <Heart
                className={`w-6 h-6 transition-colors ${
                  isLiked ? 'text-red-500 fill-red-500' : 'text-white/60 hover:text-white'
                }`}
              />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setShowLyrics(!showLyrics)}
              className={`px-4 py-2 rounded-full border transition-colors ${
                showLyrics
                  ? 'border-amber-400 text-amber-400'
                  : 'border-white/20 text-white/60 hover:text-white hover:border-white/40'
              }`}
            >
              Lyrics
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="p-3 text-white/60 hover:text-white transition-colors"
            >
              <Share2 className="w-6 h-6" />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="p-3 text-white/60 hover:text-white transition-colors"
            >
              <MoreHorizontal className="w-6 h-6" />
            </motion.button>
          </motion.div>

          {/* Waveform Visualization */}
          {isPlaying && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex items-center justify-center gap-1 h-16"
            >
              {Array.from({ length: 40 }).map((_, i) => (
                <motion.div
                  key={i}
                  className="w-1 bg-gradient-to-t from-amber-400 to-orange-500 rounded-full"
                  animate={{
                    height: ['20%', `${Math.random() * 80 + 20}%`, '20%'],
                  }}
                  transition={{
                    duration: 0.5 + Math.random() * 0.5,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: i * 0.05,
                  }}
                />
              ))}
            </motion.div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
