import React, { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import Terrain from './Terrain';
import { Particles, generateScatteredPositions } from './Utils';

export function PineTree({ position, isSnow = false }) {
  const gRef = useRef();

  // Give each tree a random rotation
  useMemo(() => {
    if(gRef.current) {
      gRef.current.rotation.y = Math.random() * Math.PI;
    }
  }, []);

  const leafColor = isSnow ? 0xeef5ff : 0x1c4a24;
  const leafRoughness = isSnow ? 0.6 : 0.8;
  const leafMetalness = isSnow ? 0.1 : 0.0;

  return (
    <group position={position} ref={gRef}>
      <mesh position={[0, 2, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.6, 0.8, 4, 8]} />
        <meshStandardMaterial color={0x3d2817} roughness={0.9} />
      </mesh>
      
      {[[3.5, 4.5], [2.8, 6.5], [2.0, 8.5]].map(([r, y], i) => (
        <mesh key={i} position={[0, y, 0]} castShadow receiveShadow>
          <coneGeometry args={[r, 4, 7]} />
          <meshStandardMaterial color={leafColor} roughness={leafRoughness} metalness={leafMetalness} flatShading />
        </mesh>
      ))}
    </group>
  );
}

export function Monolith({ position, colorHex }) {
  const meshRef = useRef();

  const { r, h, yOffset, speed, rotSpeedY, rotSpeedX } = useMemo(() => {
    return {
      r: 2 + Math.random() * 2,
      h: 10 + Math.random() * 25,
      yOffset: Math.random() * Math.PI * 2,
      speed: 0.001 + Math.random() * 0.002,
      rotSpeedY: (Math.random() - 0.5) * 0.005,
      rotSpeedX: (Math.random() - 0.5) * 0.002
    };
  }, []);

  useFrame((state) => {
    if (!meshRef.current) return;
    const time = state.clock.elapsedTime * 1000;
    meshRef.current.position.y = position[1] + Math.sin(time * speed + yOffset) * 3;
    meshRef.current.rotation.y += rotSpeedY;
    meshRef.current.rotation.x += rotSpeedX;
  });

  return (
    <mesh ref={meshRef} position={position} castShadow receiveShadow>
      <cylinderGeometry args={[r, r, h, 6]} />
      <meshStandardMaterial color={0x222222} roughness={0.6} metalness={0.4} flatShading />
      {colorHex && (
        <lineSegments>
          <edgesGeometry attach="geometry" args={[new THREE.CylinderGeometry(r, r, h, 6)]} />
          <lineBasicMaterial attach="material" color={colorHex} transparent opacity={0.4} blending={THREE.AdditiveBlending} />
        </lineSegments>
      )}
    </mesh>
  );
}

export default function ForestEnv() {
  const treePositions = useMemo(() => generateScatteredPositions(60, 40, true), []);
  const monolithPositions = useMemo(() => generateScatteredPositions(20, 45, true), []);

  return (
    <group>
      <ambientLight color={0x224433} intensity={0.4} />
      {/* Eerie moonlight */}
      <directionalLight color={0xccffcc} position={[-30, 80, -80]} intensity={2.0} castShadow shadow-mapSize={[2048, 2048]} />
      
      {/* Moon Mesh */}
      <mesh position={[-30, 80, -80]}>
        <sphereGeometry args={[8, 32, 32]} />
        <meshBasicMaterial color={0xddeeff} />
      </mesh>
      <pointLight color={0xbbffcc} intensity={1.5} distance={150} position={[-30, 80, -80]} />
      
      <Terrain isDesert={false} bgColor={0x08110b} />

      {treePositions.map((pos, i) => (
        <PineTree key={i} position={pos} />
      ))}

      {monolithPositions.map((pos, i) => (
        <Monolith key={i} position={pos} colorHex={0x228844} />
      ))}

      <Particles colorHex={0x88ffaa} count={200} type="FIREFLIES" />
    </group>
  );
}
