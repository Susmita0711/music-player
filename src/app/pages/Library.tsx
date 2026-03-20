import { motion } from 'motion/react';
import { useState } from 'react';
import { DndProvider, useDrag, useDrop } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { playlists as initialPlaylists, songs, Playlist } from '../data/mockData';
import { GripVertical, Play, Plus, Edit2, Trash2 } from 'lucide-react';
import { usePlayer } from '../context/PlayerContext';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

interface DragItem {
  index: number;
  id: string;
}

function PlaylistItem({ playlist, index, moveItem, onEdit, onDelete }: any) {
  const { playSong } = usePlayer();
  const [{ isDragging }, drag, preview] = useDrag({
    type: 'PLAYLIST',
    item: { index, id: playlist.id },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  const [, drop] = useDrop({
    accept: 'PLAYLIST',
    hover: (item: DragItem) => {
      if (item.index !== index) {
        moveItem(item.index, index);
        item.index = index;
      }
    },
  });

  const playlistSongs = songs.filter(s => playlist.songs.includes(s.id));

  return (
    <motion.div
      ref={(node) => preview(drop(node))}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: isDragging ? 0.5 : 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="group"
    >
      <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden hover:border-amber-400/50 transition-all duration-300">
        <div className="flex items-center gap-4 p-4">
          {/* Drag handle */}
          <div ref={drag} className="cursor-grab active:cursor-grabbing">
            <GripVertical className="w-5 h-5 text-white/40 group-hover:text-white/60" />
          </div>

          {/* Cover art */}
          <div className="relative w-24 h-24 rounded-xl overflow-hidden flex-shrink-0">
            <ImageWithFallback
              src={playlist.coverArt}
              alt={playlist.name}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            
            {/* Play button */}
            <button
              onClick={() => {
                const firstSong = playlistSongs[0];
                if (firstSong) playSong(firstSong);
              }}
              className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full flex items-center justify-center shadow-lg">
                <Play className="w-5 h-5 text-black fill-black ml-0.5" />
              </div>
            </button>
          </div>

          {/* Info */}
          <div className="flex-1 min-w-0">
            <h3 className="text-lg text-white mb-1">{playlist.name}</h3>
            <p className="text-sm text-white/60 mb-2 line-clamp-1">{playlist.description}</p>
            <div className="flex items-center gap-4 text-xs text-white/40">
              <span>{playlist.songs.length} songs</span>
              <span>•</span>
              <span>{playlist.isPublic ? 'Public' : 'Private'}</span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => onEdit(playlist)}
              className="p-2 hover:bg-white/10 rounded-lg transition-colors"
            >
              <Edit2 className="w-4 h-4 text-white/60" />
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => onDelete(playlist.id)}
              className="p-2 hover:bg-red-500/20 rounded-lg transition-colors"
            >
              <Trash2 className="w-4 h-4 text-red-400" />
            </motion.button>
          </div>
        </div>

        {/* Song preview thumbnails */}
        <div className="px-4 pb-4">
          <div className="flex gap-2">
            {playlistSongs.slice(0, 4).map((song) => (
              <div key={song.id} className="relative w-12 h-12 rounded-lg overflow-hidden">
                <ImageWithFallback
                  src={song.coverArt}
                  alt={song.title}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
            {playlistSongs.length > 4 && (
              <div className="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center text-xs text-white/40">
                +{playlistSongs.length - 4}
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function LibraryContent() {
  const [playlists, setPlaylists] = useState<Playlist[]>(initialPlaylists);
  const [editingPlaylist, setEditingPlaylist] = useState<Playlist | null>(null);

  const moveItem = (fromIndex: number, toIndex: number) => {
    setPlaylists((prev) => {
      const result = Array.from(prev);
      const [removed] = result.splice(fromIndex, 1);
      result.splice(toIndex, 0, removed);
      return result;
    });
  };

  const handleDelete = (id: string) => {
    setPlaylists((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <div className="min-h-screen p-8 pt-12">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between"
        >
          <div>
            <h1 className="text-5xl text-white mb-2">Your Library</h1>
            <p className="text-white/60">
              Manage and organize your playlists. Drag to reorder.
            </p>
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-3 bg-gradient-to-br from-amber-400 to-orange-500 text-black rounded-full flex items-center gap-2 shadow-lg shadow-amber-500/30"
          >
            <Plus className="w-5 h-5" />
            Create Playlist
          </motion.button>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-3 gap-4"
        >
          {[
            { label: 'Total Playlists', value: playlists.length },
            { label: 'Total Songs', value: playlists.reduce((acc, p) => acc + p.songs.length, 0) },
            { label: 'Public Playlists', value: playlists.filter(p => p.isPublic).length },
          ].map((stat, i) => (
            <div
              key={stat.label}
              className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6"
            >
              <div className="text-3xl text-white mb-1">{stat.value}</div>
              <div className="text-sm text-white/60">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Playlists */}
        <div className="space-y-4">
          <h2 className="text-2xl text-white">Playlists</h2>
          <div className="space-y-3">
            {playlists.map((playlist, index) => (
              <PlaylistItem
                key={playlist.id}
                playlist={playlist}
                index={index}
                moveItem={moveItem}
                onEdit={setEditingPlaylist}
                onDelete={handleDelete}
              />
            ))}
          </div>
        </div>

        {/* Recently Added */}
        <div className="space-y-4">
          <h2 className="text-2xl text-white">Recently Added Songs</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {songs.slice(0, 4).map((song, index) => (
              <motion.div
                key={song.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.02 }}
                className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl overflow-hidden hover:border-amber-400/50 transition-all duration-300 group cursor-pointer"
              >
                <div className="aspect-square relative">
                  <ImageWithFallback
                    src={song.coverArt}
                    alt={song.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  
                  <div className="absolute bottom-0 left-0 right-0 p-3">
                    <p className="text-sm text-white truncate mb-0.5">{song.title}</p>
                    <p className="text-xs text-white/60 truncate">{song.artist}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function Library() {
  return (
    <DndProvider backend={HTML5Backend}>
      <LibraryContent />
    </DndProvider>
  );
}
