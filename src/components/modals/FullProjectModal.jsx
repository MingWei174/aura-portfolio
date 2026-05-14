import React, { useState, useEffect } from 'react';
import { useStore } from '../../store/useStore';
import { AnimatePresence, motion } from 'framer-motion';

export default function FullProjectModal() {
  const { isFullProjectOpen, setFullProjectOpen, focusedProject } = useStore();
  const [bgImage, setBgImage] = useState('');
  const [slideIndex, setSlideIndex] = useState(0);

  // Background slideshow logic
  useEffect(() => {
    if (isFullProjectOpen && focusedProject) {
      const images = focusedProject.gallery && focusedProject.gallery.length > 0 
        ? focusedProject.gallery 
        : (focusedProject.image ? [focusedProject.image] : []);
        
      if (images.length > 0) {
        setBgImage(images[0]);
        let idx = 0;
        const interval = setInterval(() => {
          idx = (idx + 1) % images.length;
          setBgImage(images[idx]);
        }, 4000);
        return () => clearInterval(interval);
      } else {
        setBgImage('');
      }
    }
  }, [isFullProjectOpen, focusedProject]);

  const handleScroll = (dir) => {
    const container = document.getElementById('full-gallery');
    if (container) {
      container.scrollBy({ left: dir * container.clientWidth, behavior: 'smooth' });
    }
  };

  const renderVideo = (vUrl) => {
    if (!vUrl || vUrl.trim() === '') return null;
    let finalUrl = vUrl.trim();
    if(finalUrl.includes('youtube.com/watch?v=')) finalUrl = finalUrl.replace('watch?v=', 'embed/');
    else if(finalUrl.includes('youtu.be/')) finalUrl = finalUrl.replace('youtu.be/', 'youtube.com/embed/');

    return (
      <div className="w-full max-w-5xl mx-auto mb-10">
        <div className="text-[10px] text-[#e5a93c] mb-3 tracking-[0.2em] uppercase font-bold pl-2 border-l-2 border-[#e5a93c]">影片紀錄 (Video)</div>
        <div className="w-full aspect-video bg-black rounded-lg overflow-hidden border border-white/10 shadow-2xl flex items-center justify-center">
          {finalUrl.includes('youtube') || finalUrl.includes('vimeo') ? (
            <iframe src={finalUrl} className="w-full h-full" frameBorder="0" allowFullScreen></iframe>
          ) : (
            <video src={finalUrl} className="w-full h-full object-contain bg-black" controls autoPlay muted></video>
          )}
        </div>
      </div>
    );
  };

  if (!focusedProject) return null;

  return (
    <AnimatePresence>
      {isFullProjectOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[200] p-4 md:p-10 flex pointer-events-auto"
        >
          {/* Animated Background */}
          <motion.div 
            key={bgImage}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.2 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="absolute inset-0 z-0 bg-cover bg-center"
            style={{ backgroundImage: `url('${bgImage}')` }}
          />
          <div className="absolute inset-0 z-0 bg-black/80 backdrop-blur-md"></div>
          
          <motion.div 
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 50, opacity: 0 }}
            className="relative z-10 w-full max-w-6xl mx-auto h-[90vh] flex flex-col bg-[#111]/90 backdrop-blur-2xl rounded-2xl shadow-[0_0_50px_rgba(0,0,0,0.8)] border border-white/10 overflow-hidden"
          >
            {/* Header */}
            <div className="flex justify-between items-center p-6 md:p-8 border-b border-white/10 bg-black/60">
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-white tracking-wider">{focusedProject.title}</h2>
                <div className="text-xs text-[#e5a93c] mt-2 tracking-widest font-bold">{focusedProject.role} // {focusedProject.date}</div>
              </div>
              <button 
                onClick={() => setFullProjectOpen(false)} 
                className="text-neutral-300 hover:text-white text-xs tracking-widest border border-white/20 px-4 py-2 rounded transition-all hover:bg-white/10 uppercase font-bold"
              >
                關閉 ✕
              </button>
            </div>

            {/* Content Body */}
            <div className="flex-1 overflow-y-auto p-6 md:p-10 flex flex-col custom-scrollbar">
              
              {/* Video Section */}
              {focusedProject.videoUrl && renderVideo(focusedProject.videoUrl)}

              {/* Gallery Section */}
              {focusedProject.gallery && focusedProject.gallery.length > 0 && (
                <div className="w-full max-w-5xl mx-auto mb-10">
                  <div className="text-[10px] text-[#e5a93c] mb-3 tracking-[0.2em] uppercase font-bold pl-2 border-l-2 border-[#e5a93c]">活動照片 (Gallery)</div>
                  <div className="relative w-full aspect-video bg-[#050505] rounded-lg overflow-hidden border border-white/10 shadow-2xl group">
                    <button onClick={() => handleScroll(-1)} className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/60 text-white border border-white/20 w-11 h-11 rounded-full flex items-center justify-center cursor-pointer z-10 hover:bg-[#e5a93c] hover:text-black hover:border-[#e5a93c] transition-all opacity-0 group-hover:opacity-100">❮</button>
                    <button onClick={() => handleScroll(1)} className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/60 text-white border border-white/20 w-11 h-11 rounded-full flex items-center justify-center cursor-pointer z-10 hover:bg-[#e5a93c] hover:text-black hover:border-[#e5a93c] transition-all opacity-0 group-hover:opacity-100">❯</button>
                    <div id="full-gallery" className="flex overflow-x-auto snap-x snap-mandatory scroll-smooth h-full no-scrollbar">
                      {focusedProject.gallery.map((img, i) => (
                        <div key={i} className="flex-[0_0_100%] snap-center relative w-full h-full">
                          <img src={img} className="w-full h-full object-contain bg-black rounded-lg" />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Description Section */}
              <div className="w-full max-w-5xl mx-auto bg-white/5 p-6 md:p-8 rounded-lg border border-white/5 mt-auto">
                <div className="text-[10px] text-[#e5a93c] mb-4 tracking-[0.2em] uppercase font-bold pl-2 border-l-2 border-[#e5a93c]">詳細描述 (Description)</div>
                <p 
                  className="text-sm md:text-base text-neutral-300 leading-loose font-light whitespace-pre-wrap"
                  dangerouslySetInnerHTML={{ __html: (focusedProject.desc || "").replace(/\n/g, '<br>') }}
                ></p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
