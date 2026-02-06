
import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useScroll, Float } from '@react-three/drei';
import * as THREE from 'three';
import ParticleField from './ParticleField';
import FiltrationSystem from './FiltrationSystem';
import Bottle from './Bottle';
import Minerals from './Minerals';
import GoodnessSwirl from './GoodnessSwirl';

interface ExperienceProps {
  selectedSize: 'S' | 'M' | 'L';
}

const Experience: React.FC<ExperienceProps> = ({ selectedSize }) => {
  const scroll = useScroll();
  const groupRef = useRef<THREE.Group>(null);
  const bottleGroupRef = useRef<THREE.Group>(null);
  const filterRef = useRef<THREE.Group>(null);
  const mineralsRef = useRef<THREE.Group>(null);
  const swirlRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const offset = scroll.offset;

    // Movement of the environment
    if (groupRef.current) {
      groupRef.current.position.z = THREE.MathUtils.lerp(0, -15, offset);
      groupRef.current.position.y = THREE.MathUtils.lerp(0, 5, offset);
    }

    // Filtration System Visibility (Offset 0.2 to 0.5)
    if (filterRef.current) {
      filterRef.current.position.z = THREE.MathUtils.lerp(5, -5, offset);
      const filterVisibility = THREE.MathUtils.smoothstep(offset, 0.15, 0.35) * (1 - THREE.MathUtils.smoothstep(offset, 0.45, 0.55));
      filterRef.current.scale.setScalar(filterVisibility);
    }

    // Minerals Appearance (Offset 0.3 to 0.6)
    if (mineralsRef.current) {
      const mineralVisibility = THREE.MathUtils.smoothstep(offset, 0.3, 0.4) * (1 - THREE.MathUtils.smoothstep(offset, 0.55, 0.65));
      mineralsRef.current.scale.setScalar(mineralVisibility);
      mineralsRef.current.position.z = THREE.MathUtils.lerp(3, -1, offset);
      mineralsRef.current.rotation.y = state.clock.getElapsedTime() * 0.2;
    }

    // Goodness Swirl (Transitions from minerals into bottle - Offset 0.45 to 0.75)
    if (swirlRef.current) {
      const swirlVisibility = THREE.MathUtils.smoothstep(offset, 0.4, 0.55) * (1 - THREE.MathUtils.smoothstep(offset, 0.7, 0.8));
      swirlRef.current.scale.setScalar(swirlVisibility);
      swirlRef.current.position.y = THREE.MathUtils.lerp(3, 0, THREE.MathUtils.smoothstep(offset, 0.4, 0.65));
    }

    // Bottle Reveal (Starting EARLIER to fix the delay - Offset 0.55 to 0.75)
    if (bottleGroupRef.current) {
      const bottleVisibility = THREE.MathUtils.smoothstep(offset, 0.55, 0.7);
      bottleGroupRef.current.scale.setScalar(bottleVisibility);
      bottleGroupRef.current.position.y = THREE.MathUtils.lerp(-4, 0, bottleVisibility);
      bottleGroupRef.current.rotation.y = state.clock.getElapsedTime() * 0.3;
    }
  });

  return (
    <group>
      <group ref={groupRef}>
        <ParticleField />
      </group>

      <group ref={filterRef}>
        <FiltrationSystem />
      </group>

      <group ref={mineralsRef} scale={0}>
        <Minerals />
      </group>

      <group ref={swirlRef} scale={0}>
        <GoodnessSwirl />
      </group>

      <group ref={bottleGroupRef} scale={0}>
        <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
          <Bottle size={selectedSize} />
        </Float>
      </group>
    </group>
  );
};

export default Experience;
