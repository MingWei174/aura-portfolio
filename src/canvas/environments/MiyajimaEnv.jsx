import React, { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { WaterSurface, CausticsLights } from './WaterSurface';
import { Particles, generateScatteredPositions } from './Utils';

function WaterLantern({ position }) {
  const meshRef = useRef();

  const { yOffset, speed, baseY } = useMemo(() => {
    return {
      yOffset: Math.random() * Math.PI * 2,
      speed: 0.001 + Math.random() * 0.002,
      baseY: -4.5
    };
  }, []);

  useFrame((state) => {
    if (!meshRef.current) return;
    const time = state.clock.elapsedTime * 1000;
    meshRef.current.position.y = baseY + Math.sin(time * speed + yOffset) * 3;
    meshRef.current.rotation.y += 0.01;
  });

  return (
    <group ref={meshRef} position={[position[0], baseY, position[2]]}>
      <mesh position={[0, 0.1, 0]} castShadow>
        <boxGeometry args={[1.2, 0.2, 1.2]} />
        <meshStandardMaterial color={0x2d1a11} roughness={0.9} />
      </mesh>
      <mesh position={[0, 1.5, 0]} castShadow>
        <boxGeometry args={[1.4, 0.3, 1.4]} />
        <meshStandardMaterial color={0x2d1a11} roughness={0.9} />
      </mesh>
      <mesh position={[0, 0.8, 0]}>
        <boxGeometry args={[0.9, 1.2, 0.9]} />
        <meshStandardMaterial color={0xffeedd} emissive={0xffaa33} emissiveIntensity={0.8} />
      </mesh>
      <pointLight color={0xffaa33} intensity={1.0} distance={8} position={[0, 0.8, 0]} />
    </group>
  );
}

function ToriiGate(props) {
  return (
    <group {...props}>
      <mesh position={[-18, 18, 0]} castShadow>
        <cylinderGeometry args={[2.4, 3.0, 48, 16]} />
        <meshStandardMaterial color={0xcc3322} roughness={0.6} metalness={0.1} />
      </mesh>
      <mesh position={[18, 18, 0]} castShadow>
        <cylinderGeometry args={[2.4, 3.0, 48, 16]} />
        <meshStandardMaterial color={0xcc3322} roughness={0.6} metalness={0.1} />
      </mesh>
      <mesh position={[0, 40.5, 0]} castShadow>
        <boxGeometry args={[54, 4.5, 4.5]} />
        <meshStandardMaterial color={0xcc3322} roughness={0.6} metalness={0.1} />
      </mesh>
      <mesh position={[0, 34.5, 0]} castShadow>
        <boxGeometry args={[45, 3.6, 3.6]} />
        <meshStandardMaterial color={0xcc3322} roughness={0.6} metalness={0.1} />
      </mesh>
      <mesh position={[0, 37.5, 0]}>
        <boxGeometry args={[4.5, 7.5, 5.4]} />
        <meshStandardMaterial color={0x222222} roughness={0.6} />
      </mesh>
    </group>
  );
}

export default function MiyajimaEnv() {
  const lanternPositions = useMemo(() => generateScatteredPositions(80, 50, false), []);
  const sunRef = useRef();

  return (
    <group>
      <ambientLight color={0xffaa88} intensity={1.5} />
      <directionalLight color={0xff5500} position={[0, 5, -150]} intensity={4.0} castShadow shadow-mapSize={[2048, 2048]} />
      
      <WaterSurface colorHex={0xaa3311} isFreedom={false} />
      <CausticsLights colorHex={0xff8833} />

      {lanternPositions.map((pos, i) => (
        <WaterLantern key={i} position={pos} />
      ))}

      <Particles colorHex={0xffcc00} count={150} type="FIREFLIES" />
      
      <ToriiGate position={[0, -6, -80]} />
    </group>
  );
}
