import React, { useEffect, useState } from 'react';
import { useStore } from '../../store/useStore';

export default function ProjectDetails() {
  const { focusedProject, setFocus, setFullProjectOpen } = useStore();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (focusedProject) {
      setTimeout(() => setIsVisible(true), 50);
    } else {
      setIsVisible(false);
    }
  }, [focusedProject]);

  if (!focusedProject && !isVisible) return null;

  return (
    <div className={`fixed inset-0 z-[40] flex items-center justify-center p-4 transition-opacity duration-500 pointer-events-none ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
      
      {/* 專案簡介浮窗 (Right side positioned) */}
      <div className={`absolute top-1/2 right-[80px] -translate-y-[45%] w-[400px] bg-[#0f0f0f]/85 backdrop-blur-[20px] border border-white/10 p-[35px] rounded-xl shadow-[-10px_10px_40px_rgba(0,0,0,0.8)] pointer-events-auto transition-all duration-600 ease-[cubic-bezier(0.16,1,0.3,1)] ${isVisible ? 'translate-y-[-50%]' : ''}`}>
        
        <div className="flex justify-between items-center mb-6">
          <div className="text-[11px] text-[#e5a93c] tracking-widest bg-[#e5a93c]/10 px-3 py-1 rounded border border-[#e5a93c] font-bold">
            {focusedProject?.date || '2024.07'}
          </div>
          <button 
            onClick={() => {
              setIsVisible(false);
              setTimeout(() => setFocus(null), 500);
            }} 
            className="text-neutral-400 hover:text-white text-[11px] tracking-widest transition-colors font-bold uppercase"
          >
            關閉 ✕
          </button>
        </div>

        {focusedProject?.image && (
          <div className="w-full h-44 mb-5 rounded-lg overflow-hidden border border-white/10 shadow-[0_0_20px_rgba(0,0,0,0.5)]">
            <img src={focusedProject.image} className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700" />
          </div>
        )}

        <h3 className="text-3xl font-bold tracking-wide mb-2 text-white">{focusedProject?.title || '載入中...'}</h3>
        <div className="text-xs text-[#e5a93c] mb-4 tracking-wider font-bold">{focusedProject?.role || '---'}</div>
        
        <p 
          className="text-sm text-neutral-300 leading-loose mb-6 h-24 overflow-y-auto pr-3 font-light custom-scrollbar whitespace-pre-wrap"
          dangerouslySetInnerHTML={{ __html: (focusedProject?.desc || "---").replace(/\n/g, '<br>') }}
        ></p>

        <button 
          onClick={() => setFullProjectOpen(true)} 
          className="w-full bg-white text-black border-none rounded-md p-3 font-bold tracking-widest text-[13px] uppercase transition-all duration-300 hover:bg-[#e5a93c]"
        >
          查看完整數據 (VIEW)
        </button>
      </div>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: rgba(0, 0, 0, 0.1); }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(255, 255, 255, 0.2); border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #e5a93c; }
      `}</style>
    </div>
  );
}
