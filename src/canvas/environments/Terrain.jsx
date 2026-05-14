import React, { useMemo } from 'react';
import * as THREE from 'three';

export default function Terrain({ isDesert, bgColor }) {
  const geometry = useMemo(() => {
    const geom = new THREE.PlaneGeometry(300, 300, 40, 40);
    geom.rotateX(-Math.PI / 2);
    
    const pos = geom.attributes.position;
    for(let i=0; i<pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      const dist = Math.sqrt(x*x + z*z);
      
      if (isDesert) {
        pos.setY(i, -4);
      } else {
        if(dist > 35) pos.setY(i, (dist - 35) * 0.25 + Math.random()*1.5 - 4);
        else pos.setY(i, -4);
      }
    }
    geom.computeVertexNormals();
    return geom;
  }, [isDesert]);

  return (
    <mesh geometry={geometry} receiveShadow>
      <meshStandardMaterial color={bgColor} roughness={0.9} metalness={0.1} flatShading />
    </mesh>
  );
}
