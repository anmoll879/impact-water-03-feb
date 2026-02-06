
import React, { useRef, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { useScroll } from '@react-three/drei';
import * as THREE from 'three';

const ParticleField: React.FC = () => {
  const { mouse, viewport } = useThree();
  const scroll = useScroll();
  const cleanCount = 1000;
  const plasticCount = 350;

  const cleanMeshRef = useRef<THREE.InstancedMesh>(null);
  const plasticMeshRef = useRef<THREE.InstancedMesh>(null);
  
  const isMouseDown = useRef(false);
  const capturedPlastics = useRef<Set<number>>(new Set());
  const dummy = useMemo(() => new THREE.Object3D(), []);

  // Particle data setup
  const particles = useMemo(() => {
    const clean = Array.from({ length: cleanCount }, () => {
      const x = (Math.random() - 0.5) * 35;
      const y = (Math.random() - 0.5) * 25;
      const z = (Math.random() - 0.5) * 45;
      return {
        position: new THREE.Vector3(x, y, z),
        velocity: Math.random() * 0.04 + 0.02,
        originalX: x,
        originalY: y,
        scale: Math.random() * 0.12 + 0.06,
      };
    });

    const plastic = Array.from({ length: plasticCount }, () => ({
      position: new THREE.Vector3(
        (Math.random() - 0.5) * 22,
        (Math.random() - 0.5) * 22,
        (Math.random() - 0.5) * 35
      ),
      velocity: Math.random() * 0.07 + 0.04,
      scale: Math.random() * 0.18 + 0.08,
      rotationSpeed: (Math.random() - 0.5) * 0.15,
      noiseSeed: Math.random() * 100,
      agitationFactor: 0,
    }));

    return { clean, plastic };
  }, []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const offset = scroll.offset;
    const mousePoint = new THREE.Vector3(
      (mouse.x * viewport.width) / 2,
      (mouse.y * viewport.height) / 2,
      0
    );

    // Update Plastic Particles (Chaotic, Disrupted, and now Draggable)
    if (plasticMeshRef.current) {
      const plasticVisibility = 1 - THREE.MathUtils.smoothstep(offset, 0.4, 0.5);
      plasticMeshRef.current.visible = plasticVisibility > 0.01;

      if (plasticMeshRef.current.visible) {
        particles.plastic.forEach((p, i) => {
          // Standard motion
          p.position.x += Math.sin(t * 2.5 + p.noiseSeed) * 0.02;
          p.position.y += Math.cos(t * 2.5 + p.noiseSeed) * 0.02;
          p.position.z += p.velocity;
          if (p.position.z > 25) p.position.z = -25;

          const dx = p.position.x - mousePoint.x;
          const dy = p.position.y - mousePoint.y;
          const distSq = dx * dx + dy * dy;

          // Drag Logic: Capture particles near mouse when down
          if (isMouseDown.current && distSq < 4 && offset < 0.45) {
            capturedPlastics.current.add(i);
          }

          if (capturedPlastics.current.has(i)) {
            // Erratic follow motion
            const lerpFactor = 0.08;
            p.position.x += (mousePoint.x - p.position.x) * lerpFactor + (Math.random() - 0.5) * 0.2;
            p.position.y += (mousePoint.y - p.position.y) * lerpFactor + (Math.random() - 0.5) * 0.2;
            p.agitationFactor = THREE.MathUtils.lerp(p.agitationFactor, 1, 0.1);
            
            // If mouse is released, eventually release the particle
            if (!isMouseDown.current) {
              capturedPlastics.current.delete(i);
            }
          } else {
            // Normal interaction: Violent repulsion
            if (distSq < 16) {
              const force = (16 - distSq) * 0.04;
              p.position.x += dx * force + (Math.random() - 0.5) * 0.1;
              p.position.y += dy * force + (Math.random() - 0.5) * 0.1;
            }
            p.agitationFactor = THREE.MathUtils.lerp(p.agitationFactor, 0, 0.05);
          }

          dummy.position.copy(p.position);
          dummy.rotation.set(
            t * p.rotationSpeed * (5 + p.agitationFactor * 10), 
            t * p.rotationSpeed * (3 + p.agitationFactor * 8), 
            t * p.rotationSpeed * (7 + p.agitationFactor * 12)
          );
          dummy.scale.setScalar(p.scale * plasticVisibility * (1 + p.agitationFactor * 0.5));
          dummy.updateMatrix();
          plasticMeshRef.current!.setMatrixAt(i, dummy.matrix);
        });
        plasticMeshRef.current.instanceMatrix.needsUpdate = true;
      }
    }

    // Update Clean Water Particles (Serene, Refractive)
    if (cleanMeshRef.current) {
      particles.clean.forEach((cp, i) => {
        cp.position.z += cp.velocity;
        if (cp.position.z > 25) cp.position.z = -25;

        // Interaction with mouse (standard serenity)
        const mDx = mousePoint.x - cp.position.x;
        const mDy = mousePoint.y - cp.position.y;
        const mDistSq = mDx * mDx + mDy * mDy;
        
        if (mDistSq < 14) {
          cp.position.x += mDx * 0.007;
          cp.position.y += mDy * 0.007;
        } else {
          cp.position.x += (cp.originalX - cp.position.x) * 0.015;
          cp.position.y += (cp.originalY - cp.position.y) * 0.015;
        }

        // Interaction with captured/agitated microplastics
        if (capturedPlastics.current.size > 0) {
          capturedPlastics.current.forEach((pIdx) => {
            const plasticP = particles.plastic[pIdx];
            const pDx = cp.position.x - plasticP.position.x;
            const pDy = cp.position.y - plasticP.position.y;
            const pDistSq = pDx * pDx + pDy * pDy;
            
            if (pDistSq < 2) { // Gently nudge away from agitated plastic
              const nudge = (2 - pDistSq) * 0.05;
              cp.position.x += pDx * nudge;
              cp.position.y += pDy * nudge;
            }
          });
        }

        dummy.position.copy(cp.position);
        dummy.scale.setScalar(cp.scale);
        dummy.rotation.set(t * 0.1, t * 0.1, 0);
        dummy.updateMatrix();
        cleanMeshRef.current!.setMatrixAt(i, dummy.matrix);
      });
      cleanMeshRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group 
      onPointerDown={(e) => { 
        e.stopPropagation();
        isMouseDown.current = true; 
      }}
      onPointerUp={(e) => { 
        e.stopPropagation();
        isMouseDown.current = false; 
      }}
      onPointerLeave={() => { 
        isMouseDown.current = false; 
      }}
    >
      {/* Invisible plane for catching drag events even when not over a particle */}
      <mesh visible={false}>
        <planeGeometry args={[50, 50]} />
        <meshBasicMaterial transparent opacity={0} />
      </mesh>

      {/* Clean Water Droplets */}
      <instancedMesh ref={cleanMeshRef} args={[undefined, undefined, cleanCount]}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshPhysicalMaterial
          color="#a5f3fc"
          transmission={1.0}
          roughness={0.05}
          thickness={1.5}
          ior={1.333}
          clearcoat={1.0}
          clearcoatRoughness={0}
          emissive="#38bdf8"
          emissiveIntensity={0.8}
          attenuationDistance={0.5}
          attenuationColor="#7dd3fc"
          transparent
          opacity={0.9}
        />
      </instancedMesh>

      {/* Impurities / Plastics */}
      <instancedMesh ref={plasticMeshRef} args={[undefined, undefined, plasticCount]}>
        <icosahedronGeometry args={[1, 0]} />
        <meshPhysicalMaterial
          color="#2a2a3a" // Slightly brighter base for better visibility
          roughness={0.7} // Reduced roughness to allow some specular pick-up
          metalness={0.2} 
          flatShading={true}
          emissive="#9933ff" // Switched to a more visible deep magenta/purple glow
          emissiveIntensity={0.6} // Boosted intensity for "unnatural" scientific feel
          sheen={1.0}
          sheenRoughness={0.5}
          sheenColor="#ff0066"
          clearcoat={0.8} // Added clearcoat to catch highlights from the cyan scene lights
          clearcoatRoughness={0.1}
          transparent
          opacity={1}
        />
      </instancedMesh>
    </group>
  );
};

export default ParticleField;