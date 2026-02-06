
import React, { useMemo } from 'react';
import * as THREE from 'three';

interface BottleProps {
  size: 'S' | 'M' | 'L';
}

const Bottle: React.FC<BottleProps> = ({ size }) => {
  const height = size === 'S' ? 2.8 : size === 'M' ? 3.6 : 4.4;
  const width = 1.1;
  const depth = 1.1;

  // Programmatic texture for the Impact Water branding
  const labelTexture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 1024;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    // Background Gradient
    const gradient = ctx.createLinearGradient(0, 0, 0, 1024);
    gradient.addColorStop(0, '#38bdf8');
    gradient.addColorStop(0.5, '#0ea5e9');
    gradient.addColorStop(1, '#00050a');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 1024, 1024);

    // Wavy Patterns
    ctx.fillStyle = 'rgba(255, 255, 255, 0.05)';
    for (let i = 0; i < 8; i++) {
      ctx.beginPath();
      ctx.moveTo(0, 400 + i * 60);
      for (let x = 0; x <= 1024; x++) {
        ctx.lineTo(x, 400 + i * 60 + Math.sin(x * 0.01 + i) * 30);
      }
      ctx.lineTo(1024, 1024);
      ctx.lineTo(0, 1024);
      ctx.fill();
    }

    // Main Vertical Logo
    ctx.save();
    ctx.translate(512, 512);
    ctx.rotate(-Math.PI / 2);
    ctx.fillStyle = 'white';
    ctx.textAlign = 'center';
    ctx.font = '900 180px Inter, sans-serif';
    ctx.fillText('IMPACT.', 0, 60);
    ctx.font = '300 60px Inter, sans-serif';
    ctx.letterSpacing = "20px";
    ctx.fillText('WATER', 0, 140);
    ctx.restore();

    // Side details
    ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
    ctx.font = 'bold 32px Inter, sans-serif';
    ctx.fillText('100% MICROPLASTIC FREE', 512, 900);
    ctx.font = 'normal 24px Inter, sans-serif';
    ctx.fillText(size === 'S' ? '500ML SUSTAINABLE PACKAGING' : size === 'M' ? '750ML SUSTAINABLE PACKAGING' : '1L SUSTAINABLE PACKAGING', 512, 940);

    const tex = new THREE.CanvasTexture(canvas);
    tex.anisotropy = 16;
    return tex;
  }, [size]);

  return (
    <group position={[0, -height / 2, 0]}>
      {/* Main Square Carton Body */}
      <mesh position={[0, height / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[width, height, depth]} />
        <meshPhysicalMaterial
          map={labelTexture}
          roughness={0.1}
          metalness={0.2}
          clearcoat={1.0}
          clearcoatRoughness={0.1}
          reflectivity={1}
        />
      </mesh>

      {/* Aesthetic Base Shadow/Glow */}
      <mesh position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[width * 2, depth * 2]} />
        <meshBasicMaterial 
          color="#38bdf8" 
          transparent 
          opacity={0.1} 
          blending={THREE.AdditiveBlending} 
        />
      </mesh>

      {/* Key Light for Highlight */}
      <pointLight position={[2, height * 0.8, 2]} intensity={5} color="#ffffff" />
      <pointLight position={[-2, height * 0.2, -2]} intensity={2} color="#0ea5e9" />
    </group>
  );
};

export default Bottle;
