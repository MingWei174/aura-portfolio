import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useStore } from '../store/useStore';
import * as THREE from 'three';
import { OrbitControls } from '@react-three/drei';

export default function CameraController() {
  const { currentPage, focusedProject } = useStore();
  const controlsRef = useRef();
  
  // 目標位置與視角
  const vec = new THREE.Vector3();
  const lookAtVec = new THREE.Vector3();

  useFrame((state, delta) => {
    // 根據當前狀態設定攝影機目標位置
    let targetX = 0;
    let targetY = 10;
    let targetZ = 50;

    let targetLookAtY = 0;

    if (focusedProject) {
      // 若有聚焦的專案，拉近視角
      targetY = 2;
      targetZ = 20;
    } else if (currentPage === 1) {
      // 展廳模式
      targetY = 2;
      targetZ = 45;
    } else {
      // 首頁模式
      targetY = 10;
      targetZ = 50;
    }

    // 平滑移動攝影機位置
    vec.set(targetX, targetY, targetZ);
    state.camera.position.lerp(vec, delta * 3);
    
    // 平滑調整攝影機看向的目標
    lookAtVec.set(0, targetLookAtY, 0);
    if (controlsRef.current) {
        controlsRef.current.target.lerp(lookAtVec, delta * 3);
        controlsRef.current.update();
    }
  });

  return (
    <OrbitControls 
      ref={controlsRef}
      enablePan={false}
      enableZoom={true}
      minDistance={10}
      maxDistance={80}
      maxPolarAngle={Math.PI / 2 + 0.1}
      makeDefault
    />
  );
}
