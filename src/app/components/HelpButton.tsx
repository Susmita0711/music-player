import { motion } from 'motion/react';
import { HelpCircle } from 'lucide-react';
import { useState } from 'react';
import { KeyboardShortcutsModal } from './KeyboardShortcutsModal';

export function HelpButton() {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setShowModal(true)}
        className="fixed bottom-6 right-6 z-40 w-12 h-12 bg-black/40 backdrop-blur-xl border border-white/10 rounded-full flex items-center justify-center shadow-lg hover:bg-white/10 transition-colors"
      >
        <HelpCircle className="w-6 h-6 text-white/60" />
      </motion.button>

      <KeyboardShortcutsModal isOpen={showModal} onClose={() => setShowModal(false)} />
    </>
  );
}
