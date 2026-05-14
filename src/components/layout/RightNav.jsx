import React from 'react';
import { useStore } from '../../store/useStore';

export default function RightNav() {
  const { currentEnv, setEnv } = useStore();

  const environments = [
    { id: 'FREEDOM', label: '自由之海' },
    { id: 'MIYAJIMA', label: '宮島水燈' },
    { id: 'FOREST', label: '神祕森林' },
    { id: 'DESERT', label: '荒蕪沙漠' },
    { id: 'SNOW', label: '極光雪地' }
  ];

  return (
    <div className="fixed right-8 top-1/2 -translate-y-1/2 z-[30] flex flex-col gap-[15px]">
      {environments.map((env) => {
        const isActive = currentEnv === env.id;
        return (
          <div
            key={env.id}
            onClick={() => setEnv(env.id)}
            className={`w-3 h-3 border border-white/40 cursor-pointer transition-all duration-300 relative rounded-full group ${isActive ? 'bg-[#e5a93c] border-[#e5a93c] shadow-[0_0_10px_#e5a93c] scale-125' : 'hover:border-[#e5a93c] hover:bg-[#e5a93c]/30 hover:scale-125'}`}
          >
            {/* Tooltip */}
            <div className={`absolute right-6 top-1/2 -translate-y-1/2 bg-black/80 border border-white/20 px-2.5 py-1 text-[10px] tracking-widest whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded font-bold pointer-events-none`}>
              {env.label}
            </div>
          </div>
        );
      })}
    </div>
  );
}
