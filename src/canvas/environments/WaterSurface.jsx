import React, { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';

export function WaterSurface({ colorHex, isFreedom = false }) {
  const meshRef = useRef();

  // Create the geometry once
  const { geometry, baseY } = useMemo(() => {
    const size = 300;
    const seg = 60;
    const geom = new THREE.PlaneGeometry(size, size, seg, seg);
    geom.rotateX(-Math.PI / 2);
    
    const pos = geom.attributes.position;
    const yOffset = -5.6;
    const baseArr = new Float32Array(pos.count);
    for (let i = 0; i < pos.count; i++) {
      pos.setY(i, yOffset);
      baseArr[i] = yOffset;
    }
    return { geometry: geom, baseY: baseArr };
  }, []);

  useFrame((state) => {
    if (!meshRef.current) return;
    const time = state.clock.elapsedTime * 1000;
    const pos = meshRef.current.geometry.attributes.position;
    
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      let y;
      if (isFreedom) {
        const wave1 = Math.sin(x * 0.03 + time * 0.001) * 2.0;
        const wave2 = Math.cos(z * 0.02 + time * 0.0008) * 1.5;
        const wave3 = Math.sin((x+z) * 0.015 - time * 0.0005) * 1.0;
        y = baseY[i] + wave1 + wave2 + wave3;
      } else {
        const wave1 = Math.sin(x * 0.08 + time * 0.001) * 0.6;
        const wave2 = Math.cos(z * 0.06 + time * 0.0015) * 0.4;
        const wave3 = Math.sin((x+z) * 0.04 - time * 0.0008) * 0.3;
        y = baseY[i] + wave1 + wave2 + wave3;
      }
      pos.setY(i, y);
    }
    pos.needsUpdate = true;
    meshRef.current.geometry.computeVertexNormals();
  });

  return (
    <mesh ref={meshRef} geometry={geometry} receiveShadow>
      <meshStandardMaterial 
        color={colorHex} 
        roughness={isFreedom ? 0.1 : 0.3}
        metalness={isFreedom ? 0.4 : 0.2}
        transparent 
        opacity={isFreedom ? 0.95 : 0.85}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

export function CausticsLights({ colorHex }) {
  const cPositions = [[-10,0],[-5,8],[4,-6],[12,4],[0,-10],[-8,-4],[8,6],[0,3],[-4,-8],[8,-3]];
  const yOffset = -5.6;

  const lightRefs = useRef([]);

  useFrame((state) => {
    const time = state.clock.elapsedTime * 1000;
    lightRefs.current.forEach((cl, i) => {
      if(!cl) return;
      // deterministic random offset based on index
      const o = (i * 1.23) % (Math.PI * 2);
      const cx = cPositions[i][0] * 1.5;
      const cz = cPositions[i][1] * 1.5;
      const cy = yOffset - 1.0;

      cl.position.x = cx + Math.sin(time * 0.0016 + o) * 3.0;
      cl.position.z = cz + Math.cos(time * 0.0013 + o) * 2.6;
      cl.position.y = cy + Math.sin(time * 0.0028 + o) * 0.12;
      cl.intensity = 0.5 + Math.sin(time * 0.0032 + o) * 0.42;
    });
  });

  return (
    <group>
      {cPositions.map((_, i) => (
        <pointLight 
          key={i} 
          ref={el => lightRefs.current[i] = el}
          color={colorHex} 
          distance={25}
        />
      ))}
    </group>
  );
}
