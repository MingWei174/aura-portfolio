import React from 'react';
import { useStore } from '../../store/useStore';

export default function Sidebar() {
  const { isSidebarOpen, toggleSidebar, profileData, currentPage, setPage, setPwdModalOpen } = useStore();

  return (
    <>
      {/* 暗化背景 */}
      <div 
        className={`fixed inset-0 bg-black/70 backdrop-blur-sm z-[99] transition-opacity duration-500 ${isSidebarOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        onClick={() => toggleSidebar(false)}
      />
      
      {/* 觸發區 */}
      <div 
        className="fixed top-0 left-0 w-10 h-full z-[102] cursor-pointer"
        onMouseEnter={() => toggleSidebar(true)}
      />

      {/* 側邊欄本體 */}
      <nav className={`fixed top-0 left-0 h-full w-[340px] bg-[#0f0f0f]/98 border-r border-white/5 z-[100] transform transition-transform duration-500 p-10 flex flex-col justify-between overflow-y-auto custom-scrollbar shadow-[20px_0_50px_rgba(0,0,0,0.9)] ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div>
          <div className="text-center mb-10 pt-4">
            <div className="relative w-28 h-28 mx-auto mb-4 border-2 border-[#e5a93c] rounded-full p-1 shadow-[0_0_15px_rgba(229,169,60,0.4)] transition-transform hover:scale-105">
              <img src={profileData.avatar || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80'} alt="avatar" className="w-full h-full rounded-full object-cover" />
            </div>
            <h2 className="font-bold text-2xl tracking-widest text-white mb-1">{profileData.name}</h2>
            <p className="text-[#e5a93c] text-xs tracking-wider mb-6">{profileData.title}</p>
            
            <div className="text-xs text-neutral-300 text-left space-y-3 bg-white/5 p-5 rounded-lg border border-white/5">
              {(profileData.details || []).map((line, i) => {
                const parts = line.split(' ');
                const icon = parts.length > 1 ? parts[0] : '•';
                const text = parts.length > 1 ? parts.slice(1).join(' ') : line;
                return (
                  <p key={i} className="flex items-center gap-2"><span>{icon}</span> <span>{text}</span></p>
                );
              })}
            </div>
          </div>
          
          <ul className="space-y-6 text-[14px] tracking-widest relative ml-4 mb-12">
            {['首頁大廳', '3D 全息展廳', '吉他新手工作坊'].map((name, idx) => (
              <li 
                key={idx}
                className={`relative cursor-pointer transition-colors font-bold ${currentPage === idx ? 'text-white' : 'text-[#888] hover:text-white'}`}
                onClick={() => { setPage(idx); toggleSidebar(false); }}
              >
                {currentPage === idx && <span className="absolute -left-4 top-1/2 -translate-y-1/2 w-1 h-1 rounded-full bg-[#e5a93c]"></span>}
                <span className="text-[10px] text-neutral-600 mr-3">0{idx + 1}</span> {name}
              </li>
            ))}
          </ul>
        </div>
        <div className="border-t border-white/10 pt-6 mt-4">
          <button 
            onClick={() => {
              toggleSidebar(false);
              setPwdModalOpen(true);
            }} 
            className="w-full py-3 bg-white/5 border border-white/10 text-xs text-neutral-300 hover:bg-[#e5a93c] hover:text-black hover:border-[#e5a93c] transition-all rounded-lg font-bold tracking-widest uppercase"
          >
            ✎ 系統覆寫 (EDIT)
          </button>
        </div>
      </nav>
      <style>{`
        .custom-scrollbar::-webkit-scrollbar { display: none; }
      `}</style>
    </>
  );
}