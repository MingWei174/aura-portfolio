import React from 'react';
import { useStore } from '../../store/useStore';
import { Sky } from '@react-three/drei';

import FreedomEnv from './FreedomEnv';
import MiyajimaEnv from './MiyajimaEnv';
import ForestEnv from './ForestEnv';
import DesertEnv from './DesertEnv';
import SnowEnv from './SnowEnv';

export default function EnvironmentManager() {
  const currentEnv = useStore((state) => state.currentEnv);

  const configs = {
    FREEDOM: { fog: '#88ccff', density: 0.002, sunPosition: [10, 100, 10], skyConfig: { turbidity: 0.1, rayleigh: 0.2, mieCoefficient: 0.005, mieDirectionalG: 0.8 } },
    MIYAJIMA: { fog: '#ff6b35', density: 0.003, sunPosition: [0, -2, -150], skyConfig: { turbidity: 0.5, rayleigh: 3.0, mieCoefficient: 0.005, mieDirectionalG: 0.8 } },
    FOREST: { fog: '#0a150d', density: 0.015, sunPosition: [0, -100, 0], skyConfig: { turbidity: 1.5, rayleigh: 0.1, mieCoefficient: 0.005, mieDirectionalG: 0.8 } },
    DESERT: { fog: '#3a2211', density: 0.006, sunPosition: [40, 5, 20], skyConfig: { turbidity: 2.0, rayleigh: 1.5, mieCoefficient: 0.01, mieDirectionalG: 0.8 } },
    SNOW: { fog: '#0a111a', density: 0.008, sunPosition: [0, -100, 0], skyConfig: { turbidity: 0.1, rayleigh: 0.1, mieCoefficient: 0.001, mieDirectionalG: 0.8 } },
  };
  const config = configs[currentEnv] || configs.FREEDOM;

  return (
    <group>
      <Sky sunPosition={config.sunPosition} {...config.skyConfig} distance={1000} />
      <fogExp2 attach="fog" color={config.fog} density={config.density} />
      <color attach="background" args={[config.fog]} />
      
      <group visible={currentEnv === 'FREEDOM'}>
        <FreedomEnv />
      </group>
      <group visible={currentEnv === 'MIYAJIMA'}>
        <MiyajimaEnv />
      </group>
      <group visible={currentEnv === 'FOREST'}>
        <ForestEnv />
      </group>
      <group visible={currentEnv === 'DESERT'}>
        <DesertEnv />
      </group>
      <group visible={currentEnv === 'SNOW'}>
        <SnowEnv />
      </group>
    </group>
  );
}
