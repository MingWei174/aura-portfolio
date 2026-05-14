import React, { useEffect } from 'react';
import { useStore } from './store/useStore';
import { initFirebase } from './service/firebase';
import Sidebar from './components/layout/Sidebar';
import Scene from './canvas/Scene';
import RightNav from './components/layout/RightNav';
import ProjectDetails from './components/modals/ProjectDetails';
import { motion, AnimatePresence } from 'framer-motion';

// 新增的組件
import ToastContainer from './components/ui/Toast';
import Loader from './components/ui/Loader';
import PwdModal from './components/modals/PwdModal';
import AdminModal from './components/modals/AdminModal';
import FullProjectModal from './components/modals/FullProjectModal';
import GuitarWorkshop from './components/pages/GuitarWorkshop';

function App() {
  const currentPage = useStore((state) => state.currentPage);

  useEffect(() => {
    initFirebase();
  }, []);

  return (
    <div className="relative w-full h-screen bg-[#0a0a0a] overflow-hidden text-white font-sans">
      {/* 全域 UI 組件 */}
      <ToastContainer />
      <Loader />
      <PwdModal />
      <AdminModal />
      <FullProjectModal />

      {/* 2D UI 層 */}
      <Sidebar />
      {currentPage === 1 && <RightNav />}
      <ProjectDetails />

      {/* 首頁 (Page 0) */}
      <AnimatePresence>
        {currentPage === 0 && (
          <motion.div 
            className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, filter: "blur(20px)", scale: 1.1 }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          >
             <div className="text-center z-20 pointer-events-auto px-6">
                <div className="text-[#e5a93c] text-[10px] mb-4 tracking-[0.4em] uppercase font-bold">Welcome</div>
                <motion.h2 
                  className="text-6xl md:text-8xl font-serif tracking-[0.2em] mb-12 drop-shadow-2xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-white to-white/50"
                  initial={{ opacity: 0, y: 40, filter: "blur(10px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{ duration: 1.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                >
                  EXPLORE<br/>MY JOURNEY
                </motion.h2>
                <motion.p 
                  className="text-neutral-300 text-sm md:text-base tracking-widest max-w-xl mx-auto mb-12 leading-relaxed font-light drop-shadow"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 1, delay: 0.8 }}
                >
                  將滑鼠移至畫面左側開啟簡介選單，<br/>或直接進入 3D 全息展廳探索我的個人經歷。
                </motion.p>
                <motion.button 
                  onClick={() => useStore.getState().setPage(1)}
                  className="relative group bg-white text-black px-12 py-4 text-sm font-bold rounded-full transition-all tracking-[0.2em] shadow-[0_0_30px_rgba(255,255,255,0.2)] hover:shadow-[0_0_50px_rgba(255,255,255,0.5)]"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="relative z-10">進入展廳 (ENTER SHOWCASE)</span>
                  <div className="absolute inset-0 rounded-full bg-gradient-to-r from-transparent via-white/50 to-transparent opacity-0 group-hover:opacity-100 animate-pulse transition-opacity duration-500"></div>
                </motion.button>
             </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Page 2 */}
      <GuitarWorkshop />

      {/* 3D R3F 畫布層 (永遠在底層渲染) */}
      <div className="absolute inset-0 z-10">
        <Scene />
      </div>
    </div>
  );
}

export default App;