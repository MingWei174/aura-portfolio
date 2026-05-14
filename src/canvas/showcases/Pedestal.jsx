import React, { useRef, useState, useEffect } from 'react';
import { useStore } from '../../store/useStore';
import { useFrame } from '@react-three/fiber';
import { Edges, Image } from '@react-three/drei';
import * as THREE from 'three';

export default function Pedestal({ data, position, index }) {
  const { setFocus, focusedProject } = useStore();
  const groupRef = useRef();
  const [hovered, setHovered] = useState(false);
  const [texture, setTexture] = useState(null);

  useEffect(() => {
    if (data?.image) {
      const loader = new THREE.TextureLoader();
      loader.setCrossOrigin('anonymous');
      loader.load(data.image, (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace;
        setTexture(tex);
      });
    }
  }, [data?.image]);

  const isFocused = focusedProject?.id === data.id;

  // 動畫：浮動效果，若是 focused 則下沉
  useFrame((state) => {
    if (groupRef.current) {
      let targetY = isFocused ? -3.0 : position[1];
      if (!isFocused && focusedProject) targetY = -6.0; // 其他展櫃下沉
      
      const currentY = groupRef.current.position.y;
      groupRef.current.position.y += (targetY - currentY) * 0.1;
      
      if (!focusedProject) {
        groupRef.current.position.y += Math.sin(state.clock.elapsedTime * 1.5 + index) * 0.005;
      }
    }
  });

  const gH = 3.6;

  return (
    <group 
      position={position} 
      ref={groupRef}
      onClick={(e) => {
        e.stopPropagation();
        if (!focusedProject) setFocus(data);
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        if (!focusedProject) {
          setHovered(true);
          document.body.style.cursor = 'pointer';
        }
      }}
      onPointerOut={(e) => {
        e.stopPropagation();
        setHovered(false);
        document.body.style.cursor = 'auto';
      }}
    >
      {/* 展櫃底座 (The Vault Style) */}
      <group>
        {/* Base Plate */}
        <mesh position={[0, 0.2, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.6, 0.4, 3.6]} />
          <meshStandardMaterial color={0x1c1c1c} roughness={0.8} metalness={0.2} />
        </mesh>
        
        {/* Column */}
        <mesh position={[0, 1.9, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.0, 3.0, 2.0]} />
          <meshStandardMaterial color={0x131313} roughness={0.9} metalness={0.1} />
        </mesh>
        
        {/* Top Cap */}
        <mesh position={[0, 3.6, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.3, 0.4, 3.3]} />
          <meshStandardMaterial color={0x1c1c1c} roughness={0.8} metalness={0.2} />
        </mesh>

        {/* Neon */}
        <mesh position={[0, 3.6, 0]}>
          <boxGeometry args={[3.35, 0.05, 3.35]} />
          <meshBasicMaterial color={hovered ? 0xffffff : 0xe5a93c} />
        </mesh>

        {/* Glass Box */}
        <mesh position={[0, 3.8 + gH/2, 0]}>
          <boxGeometry args={[2.8, gH, 2.8]} />
          <meshPhysicalMaterial color={0xbbddff} opacity={0.3} transparent roughness={0.1} metalness={0.5} side={THREE.DoubleSide} depthWrite={false} />
          <Edges scale={1} threshold={15} color={hovered ? 0xffffff : 0xe5a93c} />
        </mesh>

        {/* Image Plane inside glass */}
        {texture ? (
          <mesh position={[0, 3.8 + gH/2, 0]}>
            <planeGeometry args={[2.2, 2.2]} />
            <meshBasicMaterial map={texture} side={THREE.DoubleSide} />
          </mesh>
        ) : (
          <mesh position={[0, 3.8 + gH/2, 0]}>
            <planeGeometry args={[2.2, 2.2]} />
            <meshBasicMaterial color={0x111111} side={THREE.DoubleSide} />
          </mesh>
        )}

        {/* Internal Light */}
        <pointLight color={hovered ? 0xffffff : 0xccff00} intensity={hovered ? 3.0 : 1.5} distance={10.0} position={[0, 2.0, 0.5]} />
      </group>
    </group>
  );
}
