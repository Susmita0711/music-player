import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { Song, songs } from '../data/mockData';

interface PlayerContextType {
  currentSong: Song | null;
  isPlaying: boolean;
  volume: number;
  progress: number;
  queue: Song[];
  playSong: (song: Song) => void;
  togglePlay: () => void;
  nextSong: () => void;
  previousSong: () => void;
  setVolume: (volume: number) => void;
  setProgress: (progress: number) => void;
  addToQueue: (song: Song) => void;
  removeFromQueue: (songId: string) => void;
  reorderQueue: (startIndex: number, endIndex: number) => void;
  clearQueue: () => void;
}

const PlayerContext = createContext<PlayerContextType | undefined>(undefined);

export function PlayerProvider({ children }: { children: React.ReactNode }) {
  const [currentSong, setCurrentSong] = useState<Song | null>(songs[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolumeState] = useState(70);
  const [progress, setProgressState] = useState(0);
  const [queue, setQueue] = useState<Song[]>([...songs.slice(1, 4)]);

  // Auto-progress simulation
  useEffect(() => {
    if (!isPlaying || !currentSong) return;

    const interval = setInterval(() => {
      setProgressState((prev) => {
        if (prev >= 100) {
          return 100; // Don't auto-advance in this version
        }
        return prev + (100 / currentSong.duration);
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isPlaying, currentSong]);

  const playSong = useCallback((song: Song) => {
    setCurrentSong(song);
    setIsPlaying(true);
    setProgressState(0);
  }, []);

  const togglePlay = useCallback(() => {
    setIsPlaying((prev) => !prev);
  }, []);

  const nextSong = useCallback(() => {
    if (queue.length > 0) {
      const next = queue[0];
      setCurrentSong(next);
      setQueue((prev) => prev.slice(1));
      setProgressState(0);
    }
  }, [queue]);

  const previousSong = useCallback(() => {
    if (progress > 10) {
      setProgressState(0);
    } else {
      // Go to actual previous song logic
      const currentIndex = songs.findIndex((s) => s.id === currentSong?.id);
      if (currentIndex > 0) {
        playSong(songs[currentIndex - 1]);
      }
    }
  }, [progress, currentSong, playSong]);

  const setVolume = useCallback((newVolume: number) => {
    setVolumeState(newVolume);
  }, []);

  const setProgress = useCallback((newProgress: number) => {
    setProgressState(newProgress);
  }, []);

  const addToQueue = useCallback((song: Song) => {
    setQueue((prev) => [...prev, song]);
  }, []);

  const removeFromQueue = useCallback((songId: string) => {
    setQueue((prev) => prev.filter((s) => s.id !== songId));
  }, []);

  const reorderQueue = useCallback((startIndex: number, endIndex: number) => {
    setQueue((prev) => {
      const result = Array.from(prev);
      const [removed] = result.splice(startIndex, 1);
      result.splice(endIndex, 0, removed);
      return result;
    });
  }, []);

  const clearQueue = useCallback(() => {
    setQueue([]);
  }, []);

  return (
    <PlayerContext.Provider
      value={{
        currentSong,
        isPlaying,
        volume,
        progress,
        queue,
        playSong,
        togglePlay,
        nextSong,
        previousSong,
        setVolume,
        setProgress,
        addToQueue,
        removeFromQueue,
        reorderQueue,
        clearQueue,
      }}
    >
      {children}
    </PlayerContext.Provider>
  );
}

export function usePlayer() {
  const context = useContext(PlayerContext);
  if (!context) {
    throw new Error('usePlayer must be used within PlayerProvider');
  }
  return context;
}