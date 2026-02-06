
import React from 'react';
import { Float, Sphere, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

const MineralMolecule = ({ position, label, color, scale = 1 }: { position: [number, number, number], label: string, color: string, scale?: number }) => {
  return (
    <Float speed={3} rotationIntensity={1} floatIntensity={2}>
      <group position={position} scale={scale}>
        {/* Core Nucleus */}
        <Sphere args={[0.3, 32, 32]}>
          <meshPhysicalMaterial 
            color={color} 
            emissive={color} 
            emissiveIntensity={2} 
            toneMapped={false}
            roughness={0}
            metalness={1}
          />
        </Sphere>
        
        {/* Outer Glow / Electron Shell */}
        <mesh>
          <sphereGeometry args={[0.5, 32, 32]} />
          <MeshDistortMaterial
            distort={0.4}
            speed={5}
            color={color}
            transparent
            opacity={0.15}
            blending={THREE.AdditiveBlending}
          />
        </mesh>

        {/* Bonding Rods (Abstract) */}
        {[0, 1, 2].map((i) => (
          <mesh key={i} rotation={[i * Math.PI / 1.5, 0, 0]}>
            <cylinderGeometry args={[0.01, 0.01, 1.2, 8]} />
            <meshBasicMaterial color={color} transparent opacity={0.2} />
          </mesh>
        ))}

        {/* Secondary Particles */}
        <group rotation={[Math.PI / 4, 0, 0]}>
           <mesh position={[0.8, 0, 0]}>
             <sphereGeometry args={[0.08, 16, 16]} />
             <meshBasicMaterial color={color} />
           </mesh>
           <mesh position={[-0.8, 0, 0]}>
             <sphereGeometry args={[0.08, 16, 16]} />
             <meshBasicMaterial color={color} />
           </mesh>
        </group>
      </group>
    </Float>
  );
};

const Minerals: React.FC = () => {
  return (
    <group position={[2, 0, 0]}>
      {/* Magnesium (Mg) */}
      <MineralMolecule position={[-1.5, 1, 0]} label="Mg" color="#38bdf8" scale={0.8} />
      
      {/* Sodium (Na) */}
      <MineralMolecule position={[1, -1, -1]} label="Na" color="#7dd3fc" scale={0.6} />
      
      {/* Potassium (K) */}
      <MineralMolecule position={[0, 1.5, -2]} label="K" color="#0ea5e9" scale={1} />

      {/* Connection Field Lines */}
      <mesh rotation={[0, 0, Math.PI / 2]} position={[0, 0, -1]}>
        <torusGeometry args={[3, 0.005, 16, 100]} />
        <meshBasicMaterial color="#38bdf8" transparent opacity={0.1} />
      </mesh>
    </group>
  );
};

export default Minerals;
