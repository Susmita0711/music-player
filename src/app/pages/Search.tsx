import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';
import { Search as SearchIcon, Mic, X, Play, TrendingUp } from 'lucide-react';
import { songs, playlists, moodCategories } from '../data/mockData';
import { usePlayer } from '../context/PlayerContext';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function Search() {
  const [query, setQuery] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [results, setResults] = useState<any[]>([]);
  const { playSong } = usePlayer();

  // Search logic
  useEffect(() => {
    if (query.trim() === '') {
      setResults([]);
      return;
    }

    const searchLower = query.toLowerCase();
    const songResults = songs.filter(
      (s) =>
        s.title.toLowerCase().includes(searchLower) ||
        s.artist.toLowerCase().includes(searchLower) ||
        s.album.toLowerCase().includes(searchLower) ||
        s.genre.toLowerCase().includes(searchLower)
    );

    const playlistResults = playlists.filter(
      (p) =>
        p.name.toLowerCase().includes(searchLower) ||
        p.description.toLowerCase().includes(searchLower)
    );

    setResults([
      ...songResults.map((s) => ({ ...s, type: 'song' })),
      ...playlistResults.map((p) => ({ ...p, type: 'playlist' })),
    ]);
  }, [query]);

  const trendingSearches = ['Electronic', 'Chill', 'Workout', 'Jazz', 'Intense'];

  return (
    <div className="min-h-screen p-8 pt-12">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Search Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <h1 className="text-5xl text-white">Search</h1>

          {/* Search Bar */}
          <div className="relative">
            <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden focus-within:border-amber-400/50 transition-all duration-300">
              <div className="flex items-center gap-4 p-4">
                <SearchIcon className="w-6 h-6 text-white/40" />
                
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="What do you want to listen to?"
                  className="flex-1 bg-transparent text-white placeholder:text-white/40 outline-none"
                />

                <AnimatePresence>
                  {query && (
                    <motion.button
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      onClick={() => setQuery('')}
                      className="p-1 hover:bg-white/10 rounded-full transition-colors"
                    >
                      <X className="w-5 h-5 text-white/60" />
                    </motion.button>
                  )}
                </AnimatePresence>

                {/* Voice Search */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setIsListening(!isListening)}
                  className={`p-3 rounded-full transition-all ${
                    isListening
                      ? 'bg-gradient-to-br from-amber-400 to-orange-500 shadow-lg shadow-amber-500/50'
                      : 'bg-white/10 hover:bg-white/20'
                  }`}
                >
                  <Mic className={`w-5 h-5 ${isListening ? 'text-black' : 'text-white/60'}`} />
                </motion.button>
              </div>

              {/* Visual Equalizer when listening */}
              <AnimatePresence>
                {isListening && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 80, opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="flex items-center justify-center gap-1 px-4 pb-4 overflow-hidden"
                  >
                    {Array.from({ length: 30 }).map((_, i) => (
                      <motion.div
                        key={i}
                        className="w-1 bg-gradient-to-t from-amber-400 to-orange-500 rounded-full"
                        animate={{
                          height: [`${Math.random() * 30 + 10}%`, `${Math.random() * 80 + 20}%`, `${Math.random() * 30 + 10}%`],
                        }}
                        transition={{
                          duration: 0.3 + Math.random() * 0.3,
                          repeat: Infinity,
                          ease: 'easeInOut',
                          delay: i * 0.02,
                        }}
                      />
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>

        {/* Results */}
        <AnimatePresence mode="wait">
          {results.length > 0 ? (
            <motion.div
              key="results"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
            >
              <h2 className="text-2xl text-white">Search Results</h2>
              
              <div className="space-y-2">
                {results.map((result, index) => (
                  <motion.div
                    key={result.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    onClick={() => {
                      if (result.type === 'song') {
                        playSong(result);
                      }
                    }}
                    className="group bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4 hover:border-amber-400/50 hover:bg-white/10 transition-all duration-300 cursor-pointer"
                  >
                    <div className="flex items-center gap-4">
                      <div className="relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                        <ImageWithFallback
                          src={result.coverArt}
                          alt={result.title || result.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                        
                        {result.type === 'song' && (
                          <div className="absolute inset-0 flex items-center justify-center bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity">
                            <Play className="w-6 h-6 text-white fill-white" />
                          </div>
                        )}
                      </div>

                      <div className="flex-1 min-w-0">
                        <p className="text-white mb-1 truncate">
                          {result.type === 'song' ? result.title : result.name}
                        </p>
                        <p className="text-sm text-white/60 truncate">
                          {result.type === 'song' ? (
                            <>
                              {result.artist} • {result.album}
                            </>
                          ) : (
                            <>Playlist • {result.songs.length} songs</>
                          )}
                        </p>
                      </div>

                      <div className="px-3 py-1 bg-white/10 rounded-full text-xs text-white/60">
                        {result.type === 'song' ? result.genre : 'Playlist'}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ) : query.trim() === '' ? (
            <motion.div
              key="browse"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-8"
            >
              {/* Trending Searches */}
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-amber-400" />
                  <h2 className="text-xl text-white">Trending Searches</h2>
                </div>
                
                <div className="flex flex-wrap gap-3">
                  {trendingSearches.map((term, index) => (
                    <motion.button
                      key={term}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.05 }}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setQuery(term)}
                      className="px-6 py-3 bg-white/5 backdrop-blur-xl border border-white/10 rounded-full text-white hover:border-amber-400/50 hover:bg-white/10 transition-all duration-300"
                    >
                      {term}
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Browse by Mood */}
              <div className="space-y-4">
                <h2 className="text-xl text-white">Browse by Mood</h2>
                
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {moodCategories.map((mood, index) => (
                    <motion.div
                      key={mood.name}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.05 }}
                      whileHover={{ scale: 1.02, y: -4 }}
                      onClick={() => setQuery(mood.name)}
                      className="relative h-32 rounded-2xl overflow-hidden cursor-pointer group"
                      style={{
                        background: `linear-gradient(135deg, ${mood.color}60, ${mood.color}20)`,
                      }}
                    >
                      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                      <div className="absolute inset-0 p-6 flex items-end">
                        <h3 className="text-xl text-white">{mood.name}</h3>
                      </div>
                      
                      {/* Animated glow */}
                      <motion.div
                        className="absolute top-0 right-0 w-20 h-20 rounded-full blur-2xl"
                        style={{ backgroundColor: mood.color }}
                        animate={{
                          opacity: [0.3, 0.6, 0.3],
                          scale: [1, 1.2, 1],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }}
                      />
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Popular Songs */}
              <div className="space-y-4">
                <h2 className="text-xl text-white">Popular Right Now</h2>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {songs.slice(0, 4).map((song, index) => (
                    <motion.div
                      key={song.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.05 }}
                      whileHover={{ scale: 1.02 }}
                      onClick={() => playSong(song)}
                      className="group bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl overflow-hidden hover:border-amber-400/50 transition-all duration-300 cursor-pointer"
                    >
                      <div className="aspect-square relative">
                        <ImageWithFallback
                          src={song.coverArt}
                          alt={song.title}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                        
                        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <div className="w-12 h-12 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full flex items-center justify-center shadow-lg">
                            <Play className="w-5 h-5 text-black fill-black ml-0.5" />
                          </div>
                        </div>

                        <div className="absolute bottom-0 left-0 right-0 p-3">
                          <p className="text-sm text-white truncate mb-0.5">{song.title}</p>
                          <p className="text-xs text-white/60 truncate">{song.artist}</p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="no-results"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-16"
            >
              <p className="text-xl text-white/40">No results found for "{query}"</p>
              <p className="text-sm text-white/30 mt-2">Try different keywords</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
