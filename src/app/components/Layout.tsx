import { Outlet } from 'react-router';
import { FloatingDock } from './FloatingDock';
import { MiniPlayer } from './MiniPlayer';
import { BackgroundParticles } from './BackgroundParticles';
import { Toast } from './Toast';
import { HelpButton } from './HelpButton';
import { useKeyboardShortcuts } from '../hooks/useKeyboardShortcuts';

export function Layout() {
  useKeyboardShortcuts();

  return (
    <div className="min-h-screen bg-background dark relative overflow-hidden">
      {/* Background gradient */}
      <div className="fixed inset-0 bg-gradient-to-br from-purple-900/20 via-background to-amber-900/10 pointer-events-none" />
      
      {/* Animated particles */}
      <BackgroundParticles />
      
      {/* Main content */}
      <div className="relative z-10 pb-32">
        <Outlet />
      </div>

      {/* Mini Player */}
      <MiniPlayer />

      {/* Floating Dock Navigation */}
      <FloatingDock />

      {/* Help Button */}
      <HelpButton />

      {/* Toast notifications */}
      <Toast />
    </div>
  );
}