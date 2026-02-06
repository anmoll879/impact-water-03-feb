
import React, { useMemo } from 'react';
import { MeshDistortMaterial, Float, MeshTransmissionMaterial } from '@react-three/drei';
import * as THREE from 'three';

const FiltrationSystem: React.FC = () => {
  // Generate light beam positions
  const beams = useMemo(() => {
    return Array.from({ length: 12 }, (_, i) => ({
      position: [
        (Math.random() - 0.5) * 12,
        (Math.random() - 0.5) * 12,
        -1.5
      ] as [number, number, number],
      rotation: [0, 0, Math.random() * Math.PI] as [number, number, number],
      scale: Math.random() * 0.8 + 0.4
    }));
  }, []);

  return (
    <group>
      {/* Volumetric Beam Field */}
      {beams.map((beam, i) => (
        <group key={i} position={beam.position} rotation={beam.rotation}>
          <mesh scale={[0.005, 20, 0.005]}>
            <cylinderGeometry />
            <meshBasicMaterial color="#7dd3fc" transparent opacity={0.4} />
          </mesh>
          <mesh scale={[0.1, 20, 0.1]}>
            <cylinderGeometry />
            <meshBasicMaterial color="#38bdf8" transparent opacity={0.03} />
          </mesh>
        </group>
      ))}

      {/* Primary Multi-Layered Volumetric Barrier */}
      <group position={[0, 0, -1]}>
        {/* Main Transmission Layer */}
        <mesh>
          <planeGeometry args={[16, 16, 1, 1]} />
          <MeshTransmissionMaterial
            backside
            samples={16}
            thickness={3.5}
            roughness={0.05}
            chromaticAberration={0.2}
            distortion={0.8}
            distortionScale={0.3}
            temporalDistortion={0.2}
            color="#0ea5e9"
            attenuationDistance={1.5}
            attenuationColor="#ffffff"
            transparent
            opacity={0.4}
          />
        </mesh>
        
        {/* Glow Halo */}
        <mesh scale={[1.1, 1.1, 1]}>
          <planeGeometry args={[16, 16]} />
          <meshBasicMaterial 
            color="#38bdf8" 
            transparent 
            opacity={0.05} 
            blending={THREE.AdditiveBlending}
            side={THREE.DoubleSide}
          />
        </mesh>
      </group>

      {/* NEW: Secondary Depth Plane 1 (Soft White/Cyan Stage) */}
      <mesh position={[0, 0, -4.5]}>
        <planeGeometry args={[20, 20]} />
        <MeshTransmissionMaterial
          thickness={1.5}
          roughness={0.1}
          chromaticAberration={0.05}
          transmission={1}
          color="#ffffff"
          transparent
          opacity={0.15}
        />
      </mesh>

      {/* NEW: Secondary Depth Plane 2 (Deep Blue Structural Stage) */}
      <mesh position={[0, 0, -5.5]}>
        <planeGeometry args={[22, 22]} />
        <MeshTransmissionMaterial
          thickness={5}
          roughness={0.2}
          chromaticAberration={0.5}
          transmission={0.8}
          color="#1e3a8a"
          transparent
          opacity={0.1}
        />
      </mesh>

      {/* Complex Scientific Annotation Grids */}
      <Float speed={1.5} rotationIntensity={0.05} floatIntensity={0.1}>
        {[0, 0.8, 1.6, 2.4, 3.2].map((zOffset, i) => (
          <mesh key={i} position={[0, 0, -zOffset - 1.5]}>
            <planeGeometry args={[15, 15, 30, 30]} />
            <meshStandardMaterial
              color="#38bdf8"
              wireframe
              transparent
              opacity={0.25 - i * 0.04}
              emissive="#0ea5e9"
              emissiveIntensity={1.5 - i * 0.25}
              side={THREE.DoubleSide}
              blending={THREE.AdditiveBlending}
            />
          </mesh>
        ))}
      </Float>
      
      {/* Central Energy Nucleus */}
      <mesh position={[0, 0, -1.05]}>
        <planeGeometry args={[14, 14, 128, 128]} />
        <MeshDistortMaterial
          speed={6}
          distort={0.45}
          color="#38bdf8"
          transparent
          opacity={0.1}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Structural Support Grid Lines */}
      <gridHelper 
        args={[30, 40, '#0ea5e9', '#000000']} 
        rotation={[Math.PI / 2, 0, 0]} 
        position={[0, 0, -6.5]} 
      />

      {/* Point Lights for Scientific Glow */}
      <pointLight position={[5, 5, -1]} intensity={5} color="#38bdf8" />
      <pointLight position={[-5, -5, -1]} intensity={5} color="#0ea5e9" />
      <pointLight position={[0, 0, -2]} intensity={10} color="#ffffff" />
    </group>
  );
};

export default FiltrationSystem;
