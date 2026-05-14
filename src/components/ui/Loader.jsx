import React from 'react';
import { useStore } from '../../store/useStore';
import { AnimatePresence, motion } from 'framer-motion';

export default function Loader() {
  const { isLoading, loadingText } = useStore();

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 bg-[#0a0a0a] z-[999] flex flex-col justify-center items-center pointer-events-auto"
        >
          <div className="font-serif text-[#e5a93c] font-bold text-3xl md:text-4xl tracking-[0.3em] animate-pulse">
            {loadingText}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
