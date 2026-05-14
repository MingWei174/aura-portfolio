import React, { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { WaterSurface, CausticsLights } from './WaterSurface';
import { Particles, generateScatteredPositions } from './Utils';

function CoordinateTree(props) {
  const branches = useMemo(() => {
    const br = [];
    for(let i=0; i<35; i++) {
      const bLen = 60 + Math.random()*60;
      const rotZ = (Math.random()-0.5)*Math.PI*1.2;
      const rotX = (Math.random()-0.5)*Math.PI*1.2;
      const x = Math.sin(rotZ) * (bLen * 0.4);
      const z = Math.sin(rotX) * (bLen * 0.4);
      br.push({ bLen, rotZ, rotX, x, z, y: 100 + Math.random()*80 });
    }
    return br;
  }, []);

  return (
    <group {...props}>
      <mesh position={[0, 90, 0]}>
        <cylinderGeometry args={[2, 8, 200, 32]} />
        <meshStandardMaterial color={0xffffff} emissive={0xddeeff} emissiveIntensity={2.0} transparent opacity={0.95} />
      </mesh>
      <mesh position={[0, 90, 0]}>
        <cylinderGeometry args={[4, 12, 200, 32]} />
        <meshBasicMaterial color={0x88ccff} transparent opacity={0.3} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
      {branches.map((b, i) => (
        <mesh key={i} position={[b.x, b.y, b.z]} rotation={[b.rotX, 0, b.rotZ]}>
          <cylinderGeometry args={[0.2, 1.5, b.bLen, 8]} />
          <meshStandardMaterial color={0xffffff} emissive={0xddeeff} emissiveIntensity={2.0} transparent opacity={0.95} />
        </mesh>
      ))}
      <pointLight color={0xaaddff} intensity={5.0} distance={150} position={[0, 20, 0]} />
    </group>
  );
}

function Seaweed({ position }) {
  const meshRef = useRef();
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.5 + position[0]) * 0.2;
      meshRef.current.rotation.z = Math.cos(state.clock.elapsedTime * 0.4 + position[2]) * 0.2;
    }
  });

  return (
    <group position={position}>
      <mesh ref={meshRef} position={[0, 2, 0]}>
        <cylinderGeometry args={[0.2, 0.4, 6, 8]} />
        <meshStandardMaterial color={0x2d5a27} roughness={0.8} />
      </mesh>
      {/* Stone base */}
      <mesh position={[0, -0.5, 0]}>
        <dodecahedronGeometry args={[1.5]} />
        <meshStandardMaterial color={0x555555} roughness={0.9} />
      </mesh>
    </group>
  );
}

export default function FreedomEnv() {
  const seaweedPositions = useMemo(() => generateScatteredPositions(40, 60, false), []);

  return (
    <group>
      <ambientLight color={0xffffff} intensity={1.5} />
      <directionalLight color={0xffffee} position={[50, 150, 20]} intensity={3.0} castShadow shadow-mapSize={[2048, 2048]} />
      
      <WaterSurface colorHex={0x0088ff} isFreedom={true} />
      <CausticsLights colorHex={0x44bbff} />

      <GiantCoordinateTree position={[0, -10, -150]} />

      {seaweedPositions.map((pos, i) => (
        <Seaweed key={`sw_${i}`} position={[pos[0], -8, pos[2]]} />
      ))}

      <Particles colorHex={0xffffff} count={80} type="BIRDS" />
    </group>
  );
}
