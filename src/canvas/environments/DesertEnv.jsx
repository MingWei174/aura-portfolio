import React, { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import Terrain from './Terrain';
import { Monolith } from './ForestEnv';
import { Particles, generateScatteredPositions } from './Utils';
function Cactus({ position }) {
  const gRef = useRef();
  
  const { yOffset, rot, arms } = useMemo(() => {
    return {
      yOffset: Math.random() * Math.PI * 2,
      rot: Math.random() * Math.PI,
      arms: Math.random() > 0.5 ? 2 : 1
    };
  }, []);

  useMemo(() => {
    if(gRef.current) {
      gRef.current.rotation.y = rot;
      gRef.current.position.y = position[1] + (Math.random() - 0.5) * 2;
    }
  }, [position, rot]);

  useFrame((state) => {
    if (gRef.current) {
      const time = state.clock.elapsedTime * 1000;
      gRef.current.position.y = position[1] + Math.sin(time * 0.001 + yOffset) * 0.5;
    }
  });

  return (
    <group position={position} ref={gRef}>
      <group position={[0, 2.5, 0]}>
        <mesh castShadow receiveShadow>
          <cylinderGeometry args={[0.8, 0.8, 5, 12]} />
          <meshStandardMaterial color={0x2e6b38} roughness={0.7} />
        </mesh>
        <mesh position={[0, 2.5, 0]} castShadow receiveShadow>
          <sphereGeometry args={[0.8, 12, 12]} />
          <meshStandardMaterial color={0x2e6b38} roughness={0.7} />
        </mesh>
      </group>
      
      {Array.from({ length: arms }).map((_, i) => {
        const sign = i === 0 ? 1 : -1;
        return (
          <group key={i} position={[sign * 1.2, 3 + Math.random(), 0]} rotation={[0, 0, -sign * 0.4]}>
            <mesh castShadow receiveShadow>
              <cylinderGeometry args={[0.6, 0.6, 2, 10]} />
              <meshStandardMaterial color={0x2e6b38} roughness={0.7} />
            </mesh>
            <mesh position={[0, 1, 0]} castShadow receiveShadow>
              <sphereGeometry args={[0.6, 10, 10]} />
              <meshStandardMaterial color={0x2e6b38} roughness={0.7} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

function Tumbleweed({ position }) {
  const meshRef = useRef();

  useMemo(() => {
    if (!meshRef.current) return;
    meshRef.current.userData = {
      vx: (Math.random() - 0.5) * 0.4,
      vz: (Math.random() - 0.5) * 0.4,
      rv: 0.05 + Math.random() * 0.05
    };
  }, []);

  useFrame((state) => {
    if (!meshRef.current) return;
    const mesh = meshRef.current;
    if (!mesh.userData.vx) {
      mesh.userData = {
        vx: (Math.random() - 0.5) * 0.4,
        vz: (Math.random() - 0.5) * 0.4,
        rv: 0.05 + Math.random() * 0.05
      };
    }
    
    mesh.position.x += mesh.userData.vx;
    mesh.position.z += mesh.userData.vz;
    
    const speed = Math.sqrt(mesh.userData.vx**2 + mesh.userData.vz**2);
    const axis = new THREE.Vector3(-mesh.userData.vz, 0, mesh.userData.vx).normalize();
    mesh.rotateOnWorldAxis(axis, speed * 0.8);
    
    if (Math.abs(mesh.position.x) > 60) mesh.position.x *= -0.9;
    if (Math.abs(mesh.position.z) > 60) mesh.position.z *= -0.9;
  });

  return (
    <mesh ref={meshRef} position={[position[0], 1.2, position[2]]} castShadow>
      <icosahedronGeometry args={[1.2, 2]} />
      <meshStandardMaterial color={0x8b6914} wireframe roughness={1.0} />
    </mesh>
  );
}

export default function DesertEnv() {
  const cactusPositions = useMemo(() => generateScatteredPositions(45, 40, false), []);
  const tumblePositions = useMemo(() => generateScatteredPositions(35, 35, false), []);

  return (
    <group>
      <ambientLight color={0xffcc88} intensity={0.9} />
      <directionalLight color={0xffaa44} position={[20, 50, 20]} intensity={2.5} castShadow shadow-mapSize={[2048, 2048]} />
      
      <Terrain isDesert={true} bgColor={0xc28742} />

      {cactusPositions.map((pos, i) => (
        <Cactus key={`c_${i}`} position={pos} />
      ))}

      {tumblePositions.map((pos, i) => (
        <Tumbleweed key={`t_${i}`} position={pos} />
      ))}

      <Particles colorHex={0xffcc88} count={100} type="RISING" />
    </group>
  );
}
