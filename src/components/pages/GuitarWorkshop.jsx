import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '../../store/useStore';

export default function GuitarWorkshop() {
  const { currentPage } = useStore();

  return (
    <AnimatePresence>
      {currentPage === 2 && (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 15 }}
          transition={{ duration: 1 }}
          className="absolute inset-0 z-20 bg-black pointer-events-auto"
        >
          <div className="w-full h-full pt-16 pb-0 px-4 md:px-10 flex flex-col">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold text-white tracking-widest border-l-4 border-[#e5a93c] pl-3">吉他新手工作坊</h2>
              <a 
                href="https://mingwei174.github.io/guitar-tuner/%E5%90%89%E4%BB%96%E6%96%B0%E6%89%8B%E5%B7%A5%E4%BD%9C%E5%9D%8A/%E5%90%89%E4%BB%96%E6%96%B0%E6%89%8B%E5%B7%A5%E4%BD%9C%E5%9D%8A.html" 
                target="_blank" 
                rel="noreferrer"
                className="text-xs text-[#e5a93c] hover:text-white transition-colors tracking-widest font-bold"
              >
                在新分頁開啟 ↗
              </a>
            </div>
            
            <div className="flex-1 bg-[#111] rounded-t-xl overflow-hidden border-t border-l border-r border-white/10 shadow-[0_-10px_40px_rgba(0,0,0,0.8)] relative">
              <div className="absolute inset-0 flex items-center justify-center text-neutral-500 text-sm tracking-widest z-0">
                載入專題內容中...
              </div>
              <iframe 
                src="https://mingwei174.github.io/guitar-tuner/%E5%90%89%E4%BB%96%E6%96%B0%E6%89%8B%E5%B7%A5%E4%BD%9C%E5%9D%8A/%E5%90%89%E4%BB%96%E6%96%B0%E6%89%8B%E5%B7%A5%E4%BD%9C%E5%9D%8A.html" 
                className="w-full h-full border-none relative z-10 bg-transparent"
                title="Guitar Tuner Workshop"
              ></iframe>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
