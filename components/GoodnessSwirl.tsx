
import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const GoodnessSwirl: React.FC = () => {
  const count = 60;
  const particles = useMemo(() => {
    return Array.from({ length: count }, () => ({
      angle: Math.random() * Math.PI * 2,
      radius: Math.random() * 2 + 0.5,
      speed: Math.random() * 0.02 + 0.01,
      yPos: (Math.random() - 0.5) * 5,
      yVelocity: Math.random() * 0.02 + 0.01,
      size: Math.random() * 0.1 + 0.05,
      color: Math.random() > 0.5 ? '#38bdf8' : '#ffffff'
    }));
  }, []);

  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (meshRef.current) {
      particles.forEach((p, i) => {
        p.angle += p.speed;
        p.yPos += p.yVelocity;
        
        // Loop position
        if (p.yPos > 4) p.yPos = -4;

        // Spiral math
        const x = Math.cos(p.angle) * p.radius;
        const z = Math.sin(p.angle) * p.radius;
        
        // Tighten swirl as it goes up
        const scaleMod = (4 - p.yPos) / 4;
        const currentRadius = p.radius * scaleMod;

        dummy.position.set(
          Math.cos(p.angle) * currentRadius,
          p.yPos,
          Math.sin(p.angle) * currentRadius
        );
        
        dummy.scale.setScalar(p.size * (1 + Math.sin(t * 3 + i) * 0.5));
        dummy.updateMatrix();
        meshRef.current!.setMatrixAt(i, dummy.matrix);
      });
      meshRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group>
      <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
        <sphereGeometry args={[1, 16, 16]} />
        <meshStandardMaterial 
          emissive="#38bdf8" 
          emissiveIntensity={2} 
          transparent 
          opacity={0.6}
        />
      </instancedMesh>
      
      {/* Central Volumetric Core */}
      <mesh>
        <cylinderGeometry args={[0.5, 0.8, 8, 32, 1, true]} />
        <meshBasicMaterial 
          color="#38bdf8" 
          transparent 
          opacity={0.05} 
          blending={THREE.AdditiveBlending} 
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
};

export default GoodnessSwirl;
