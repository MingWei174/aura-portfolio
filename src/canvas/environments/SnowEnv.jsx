import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import Terrain from './Terrain';
import { PineTree } from './ForestEnv';
import { FloatingCrystal } from './FreedomEnv';
import { Particles, generateScatteredPositions } from './Utils';
import * as THREE from 'three';

function Aurora() {
  const meshRef = useRef();
  
  useFrame((state) => {
    if (meshRef.current) {
      const t = state.clock.elapsedTime;
      meshRef.current.position.y = 80 + Math.sin(t * 0.2) * 5;
      
      meshRef.current.children.forEach((child, i) => {
        child.rotation.y = t * (0.05 + i * 0.02);
        child.rotation.z = Math.sin(t * 0.1 + i) * 0.1;
        child.scale.set(1 + Math.sin(t*0.3+i)*0.1, 1, 1 + Math.cos(t*0.2+i)*0.1);
        child.material.color.setHSL((t * 0.05 + i * 0.2) % 1, 0.8, 0.5);
      });
    }
  });

  return (
    <group ref={meshRef} position={[0, 80, -100]}>
      {[0, 1, 2].map((i) => (
        <mesh key={i}>
          <cylinderGeometry args={[120 + i*15, 120 + i*15, 40 + i*10, 64, 1, true]} />
          <meshBasicMaterial 
            color={0x00ffaa} 
            transparent 
            opacity={0.15} 
            side={THREE.DoubleSide} 
            blending={THREE.AdditiveBlending} 
            depthWrite={false}
          />
        </mesh>
      ))}
    </group>
  );
}

export default function SnowEnv() {
  const treePositions = useMemo(() => generateScatteredPositions(50, 40, true), []);
  const crystalPositions = useMemo(() => generateScatteredPositions(25, 45, true), []);

  return (
    <group>
      <Aurora />
      
      <ambientLight color={0xaaccff} intensity={0.4} />
      <directionalLight color={0xffffff} position={[20, 50, 20]} intensity={1.5} castShadow shadow-mapSize={[2048, 2048]} />
      
      <Terrain isDesert={false} bgColor={0xddeeff} />

      {treePositions.map((pos, i) => (
        <PineTree key={`t_${i}`} position={pos} isSnow={true} />
      ))}

      {crystalPositions.map((pos, i) => (
        <FloatingCrystal key={`c_${i}`} position={pos} colorHex={0x00ffff} />
      ))}

      <Particles colorHex={0xffffff} count={800} type="FALLING" />
    </group>
  );
}
