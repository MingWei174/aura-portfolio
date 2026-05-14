import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { SoftShadows } from '@react-three/drei';
import ShowcaseGallery from './showcases/ShowcaseGallery';
import CameraController from './CameraController';
import EnvironmentManager from './environments/EnvironmentManager';

export default function Scene() {
  return (
    <Canvas shadows camera={{ position: [0, 10, 50], fov: 45 }} gl={{ powerPreference: "high-performance", antialias: true, alpha: true }}>
      
      {/* 攝影機動畫控制 */}
      <CameraController />

      <Suspense fallback={null}>
        {/* 展櫃群組 */}
        <ShowcaseGallery />
        
        {/* 環境佈景 */}
        <EnvironmentManager />
      </Suspense>
    </Canvas>
  );
}