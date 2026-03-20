import { motion } from 'motion/react';
import { usePlayer } from '../context/PlayerContext';
import { X, GripVertical, Trash2 } from 'lucide-react';
import { DndProvider, useDrag, useDrop } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { formatDuration } from '../data/mockData';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface DragItem {
  index: number;
  id: string;
}

function QueueItem({ song, index, moveItem, onRemove }: any) {
  const [{ isDragging }, drag, preview] = useDrag({
    type: 'QUEUE_ITEM',
    item: { index, id: song.id },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  const [, drop] = useDrop({
    accept: 'QUEUE_ITEM',
    hover: (item: DragItem) => {
      if (item.index !== index) {
        moveItem(item.index, index);
        item.index = index;
      }
    },
  });

  return (
    <motion.div
      ref={(node) => preview(drop(node))}
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: isDragging ? 0.5 : 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="group flex items-center gap-3 p-3 rounded-lg hover:bg-white/5 transition-colors"
    >
      <div ref={drag} className="cursor-grab active:cursor-grabbing">
        <GripVertical className="w-4 h-4 text-white/40 group-hover:text-white/60" />
      </div>

      <ImageWithFallback
        src={song.coverArt}
        alt={song.title}
        className="w-10 h-10 rounded object-cover"
      />

      <div className="flex-1 min-w-0">
        <p className="text-sm text-white truncate">{song.title}</p>
        <p className="text-xs text-white/60 truncate">{song.artist}</p>
      </div>

      <span className="text-xs text-white/40">{formatDuration(song.duration)}</span>

      <button
        onClick={() => onRemove(song.id)}
        className="opacity-0 group-hover:opacity-100 p-1 hover:bg-red-500/20 rounded transition-all"
      >
        <Trash2 className="w-4 h-4 text-red-400" />
      </button>
    </motion.div>
  );
}

function QueueContent({ onClose }: { onClose: () => void }) {
  const { queue, currentSong, removeFromQueue, reorderQueue } = usePlayer();

  const moveItem = (fromIndex: number, toIndex: number) => {
    reorderQueue(fromIndex, toIndex);
  };

  return (
    <motion.div
      initial={{ x: 400, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: 400, opacity: 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      className="fixed right-6 bottom-24 w-96 max-h-[500px] bg-black/60 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl overflow-hidden z-50"
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-white/10">
        <h3 className="text-base text-white">Queue</h3>
        <button
          onClick={onClose}
          className="p-1 hover:bg-white/10 rounded-lg transition-colors"
        >
          <X className="w-5 h-5 text-white/60" />
        </button>
      </div>

      {/* Currently Playing */}
      {currentSong && (
        <div className="p-4 bg-gradient-to-br from-amber-500/20 to-orange-500/20 border-b border-white/10">
          <p className="text-xs text-white/60 mb-2">Now Playing</p>
          <div className="flex items-center gap-3">
            <ImageWithFallback
              src={currentSong.coverArt}
              alt={currentSong.title}
              className="w-12 h-12 rounded object-cover"
            />
            <div className="flex-1 min-w-0">
              <p className="text-sm text-white truncate">{currentSong.title}</p>
              <p className="text-xs text-white/60 truncate">{currentSong.artist}</p>
            </div>
          </div>
        </div>
      )}

      {/* Queue List */}
      <div className="overflow-y-auto max-h-[350px] p-2">
        {queue.length === 0 ? (
          <div className="text-center py-8 text-white/40 text-sm">
            Queue is empty
          </div>
        ) : (
          <div className="space-y-1">
            {queue.map((song, index) => (
              <QueueItem
                key={song.id}
                song={song}
                index={index}
                moveItem={moveItem}
                onRemove={removeFromQueue}
              />
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}

export function QueuePanel({ onClose }: { onClose: () => void }) {
  return (
    <DndProvider backend={HTML5Backend}>
      <QueueContent onClose={onClose} />
    </DndProvider>
  );
}
