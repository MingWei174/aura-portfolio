import React, { useEffect } from 'react';
import { useStore } from '../../store/useStore';
import { AnimatePresence, motion } from 'framer-motion';

export default function ToastContainer() {
  const { toasts, removeToast } = useStore();

  return (
    <div className="fixed top-8 left-1/2 transform -translate-x-1/2 z-[2000] flex flex-col gap-3 pointer-events-none">
      <AnimatePresence>
        {toasts.map((toast) => (
          <Toast key={toast.id} toast={toast} removeToast={removeToast} />
        ))}
      </AnimatePresence>
    </div>
  );
}

function Toast({ toast, removeToast }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      removeToast(toast.id);
    }, 3000);
    return () => clearTimeout(timer);
  }, [toast.id, removeToast]);

  const isError = toast.type === 'error';
  const bgColor = isError ? 'bg-[#e63946]' : 'bg-[#e5a93c]';
  const textColor = isError ? 'text-white' : 'text-black';

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className={`${bgColor} ${textColor} px-6 py-3 rounded shadow-[0_0_20px_rgba(0,0,0,0.8)] font-bold tracking-widest text-sm flex items-center gap-2 border border-white/10 pointer-events-auto`}
    >
      <span>{isError ? ' ' : ' '}</span>
      <span>{toast.msg}</span>
    </motion.div>
  );
}
