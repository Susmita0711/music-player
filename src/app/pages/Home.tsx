import { motion } from 'motion/react';
import { usePlayer } from '../context/PlayerContext';
import { songs, playlists, moodCategories, getSongsByEnergyRange } from '../data/mockData';
import { Play, Plus } from 'lucide-react';
import { MoodDial } from '../components/MoodDial';
import { useState } from 'react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { toast } from 'sonner';

export function Home() {
  const { playSong, addToQueue } = usePlayer();
  const [energyFilter, setEnergyFilter] = useState<[number, number]>([0, 100]);

  const filteredSongs = getSongsByEnergyRange(energyFilter[0], energyFilter[1]);

  const handleAddToQueue = (song: any) => {
    addToQueue(song);
    toast.success(`Added "${song.title}" to queue`, {
      description: `by ${song.artist}`,
      duration: 2000,
    });
  };

  return (
    <div className="min-h-screen p-8 pt-12">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          <h1 className="text-6xl tracking-tight text-white">
            Discover Your<br />
            <span className="bg-gradient-to-r from-amber-400 via-orange-500 to-pink-500 bg-clip-text text-transparent">
              Sound Journey
            </span>
          </h1>
          <p className="text-white/60 text-lg max-w-2xl">
            Curated collections that move with your mood. Experience music that adapts to your energy.
          </p>
        </motion.div>

        {/* Mood Dial */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
        >
          <MoodDial onEnergyChange={setEnergyFilter} />
        </motion.div>

        {/* Mood Categories - Horizontal Scroll */}
        <div className="space-y-4">
          <h2 className="text-2xl text-white">Moods & Vibes</h2>
          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
            {moodCategories.map((mood, index) => (
              <motion.div
                key={mood.name}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -4 }}
                className="flex-shrink-0 w-48 h-48 rounded-2xl overflow-hidden cursor-pointer group relative"
                style={{
                  background: `linear-gradient(135deg, ${mood.color}40, ${mood.color}10)`,
                }}
              >
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                <div className="absolute inset-0 p-6 flex flex-col justify-between">
                  <div
                    className="w-12 h-12 rounded-full blur-xl"
                    style={{ backgroundColor: mood.color }}
                  />
                  <div>
                    <h3 className="text-xl text-white mb-1">{mood.name}</h3>
                    <p className="text-sm text-white/60">
                      {getSongsByEnergyRange(mood.energy[0], mood.energy[1]).length} tracks
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Featured Playlists - Masonry Style */}
        <div className="space-y-4">
          <h2 className="text-2xl text-white">Featured Playlists</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {playlists.map((playlist, index) => (
              <motion.div
                key={playlist.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="group relative"
              >
                <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden hover:border-amber-400/50 transition-all duration-300">
                  <div className="aspect-square relative overflow-hidden">
                    <ImageWithFallback
                      src={playlist.coverArt}
                      alt={playlist.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
                    
                    {/* Play button overlay */}
                    <motion.button
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileHover={{ scale: 1.1 }}
                      className="absolute bottom-4 right-4 w-12 h-12 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full flex items-center justify-center shadow-lg shadow-amber-500/50 opacity-0 group-hover:opacity-100 transition-opacity"
                      onClick={() => {
                        const firstSong = songs.find(s => s.id === playlist.songs[0]);
                        if (firstSong) playSong(firstSong);
                      }}
                    >
                      <Play className="w-5 h-5 text-black fill-black ml-0.5" />
                    </motion.button>
                  </div>
                  
                  <div className="p-4">
                    <h3 className="text-base text-white mb-1 truncate">{playlist.name}</h3>
                    <p className="text-sm text-white/60 line-clamp-2">{playlist.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Trending Now - Bento Grid */}
        <div className="space-y-4">
          <h2 className="text-2xl text-white">Trending Now</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {filteredSongs.slice(0, 8).map((song, index) => (
              <motion.div
                key={song.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.02 }}
                className="group relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl overflow-hidden hover:border-amber-400/50 transition-all duration-300 cursor-pointer"
                onClick={() => playSong(song)}
              >
                <div className="aspect-square relative">
                  <ImageWithFallback
                    src={song.coverArt}
                    alt={song.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      className="w-14 h-14 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full flex items-center justify-center shadow-lg"
                    >
                      <Play className="w-6 h-6 text-black fill-black ml-0.5" />
                    </motion.div>
                  </div>

                  {/* Song info */}
                  <div className="absolute bottom-0 left-0 right-0 p-3">
                    <p className="text-sm text-white truncate mb-0.5">{song.title}</p>
                    <p className="text-xs text-white/60 truncate">{song.artist}</p>
                  </div>

                  {/* Add to queue button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleAddToQueue(song);
                    }}
                    className="absolute top-2 right-2 w-8 h-8 bg-black/60 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black/80"
                  >
                    <Plus className="w-4 h-4 text-white" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}