import React, { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';

export function Particles({ colorHex, count, type }) {
  const pointsRef = useRef();

  const { positions, phases } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const ph = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 250;
      pos[i * 3 + 1] = Math.random() * 80;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 250;
      ph[i] = Math.random() * Math.PI * 2;
    }
    return { positions: pos, phases: ph };
  }, [count]);

  useFrame((state) => {
    if (!pointsRef.current) return;
    const time = state.clock.elapsedTime;
    const posAttribute = pointsRef.current.geometry.attributes.position;
    const pos = posAttribute.array;

    for (let i = 0; i < count; i++) {
      let x = pos[i * 3];
      let y = pos[i * 3 + 1];
      let z = pos[i * 3 + 2];
      const phase = phases[i];

      if (type === 'FALLING') {
        y -= 0.1;
        if (y < -5) y = 70;
      } else if (type === 'FIREFLIES') {
        y += Math.sin(time * 2 + phase) * 0.03;
        x += Math.cos(time * 1.5 + phase) * 0.03;
      } else if (type === 'BIRDS') {
        x -= 0.4;
        y += Math.sin(time * 5 + phase) * 0.15;
        if (x < -120) x = 120;
      } else if (type === 'RISING') {
        y += 0.05;
        if (y > 70) y = -5;
      }

      pos[i * 3] = x;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = z;
    }
    posAttribute.needsUpdate = true;
  });

  const pSize = type === 'FIREFLIES' ? 0.8 : (type === 'BIRDS' ? 1.2 : 0.3);

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-phase"
          count={count}
          array={phases}
          itemSize={1}
        />
      </bufferGeometry>
      <pointsMaterial color={colorHex} size={pSize} transparent opacity={0.8} blending={THREE.AdditiveBlending} depthWrite={false} />
    </points>
  );
}

// 產生隨機分佈位置的輔助函數
export function generateScatteredPositions(count, minRadius, isForestOrSnow = false) {
  const positions = [];
  let added = 0;
  while (added < count) {
    const x = (Math.random() - 0.5) * 250;
    const z = (Math.random() - 0.5) * 250;
    const dist = Math.sqrt(x * x + z * z);
    
    if (dist >= minRadius) {
      let yBase = -4;
      if (isForestOrSnow && dist > 35) {
        yBase = (dist - 35) * 0.25 - 4;
      }
      positions.push([x, yBase, z]);
      added++;
    }
  }
  return positions;
}
