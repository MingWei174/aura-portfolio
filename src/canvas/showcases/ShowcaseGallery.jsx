import React from 'react';
import { useStore } from '../../store/useStore';
import Pedestal from './Pedestal';

export default function ShowcaseGallery() {
  const projectsData = useStore((state) => state.projectsData);
  let displayData = projectsData;
  if (projectsData.length === 0) {
    displayData = Array.from({ length: 5 }).map((_, i) => ({
      id: `mock_${i}`,
      title: `測試展櫃 ${i + 1}`,
      role: 'Frontend Developer',
      date: '2024.01',
      desc: '資料庫目前無資料，這是作為展示用的預設資料。',
      image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80'
    }));
  }

  const count = Math.min(displayData.length, 10);
  const radius = 24;
  const totalAngle = Math.PI * 0.55;
  const startAngle = count === 1 ? 0 : -totalAngle / 2;
  const angleStep = count === 1 ? 0 : totalAngle / (count - 1);

  return (
    <group>
      {displayData.slice(0, 10).map((project, i) => {
        const angle = startAngle + i * angleStep;
        const x = Math.sin(angle) * radius;
        const z = Math.cos(angle) * radius - radius + 15;
        
        return (
          <Pedestal 
            key={project.id} 
            data={project} 
            position={[x, -4, z]} 
            index={i} 
          />
        );
      })}
    </group>
  );
}