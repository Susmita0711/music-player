import { useEffect } from 'react';
import { usePlayer } from '../context/PlayerContext';
import { useNavigate } from 'react-router';

export function useKeyboardShortcuts(onShowHelp?: () => void) {
  const { togglePlay, nextSong, previousSong, setVolume, volume } = usePlayer();
  const navigate = useNavigate();

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      // Ignore if user is typing in an input
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }

      switch (e.key.toLowerCase()) {
        case ' ':
          e.preventDefault();
          togglePlay();
          break;
        case 'arrowright':
          if (e.shiftKey) {
            nextSong();
          }
          break;
        case 'arrowleft':
          if (e.shiftKey) {
            previousSong();
          }
          break;
        case 'arrowup':
          e.preventDefault();
          setVolume(Math.min(100, volume + 5));
          break;
        case 'arrowdown':
          e.preventDefault();
          setVolume(Math.max(0, volume - 5));
          break;
        case '?':
          if (onShowHelp) {
            e.preventDefault();
            onShowHelp();
          }
          break;
        case 'h':
          if (e.ctrlKey || e.metaKey) {
            e.preventDefault();
            navigate('/');
          }
          break;
        case 's':
          if (e.ctrlKey || e.metaKey) {
            e.preventDefault();
            navigate('/search');
          }
          break;
        case 'l':
          if (e.ctrlKey || e.metaKey) {
            e.preventDefault();
            navigate('/library');
          }
          break;
        case 'p':
          if (e.ctrlKey || e.metaKey) {
            e.preventDefault();
            navigate('/now-playing');
          }
          break;
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [togglePlay, nextSong, previousSong, setVolume, volume, navigate, onShowHelp]);
}