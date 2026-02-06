import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function WaterSurface() {
	const meshRef = useRef<THREE.Mesh>(null!);

	// We'll use a high-poly plane to make the ripples smooth
	// args: [width, height, widthSegments, heightSegments]
	const geomArgs: [number, number, number, number] = [30, 30, 64, 64];

	useFrame((state) => {
		const t = state.clock.getElapsedTime();

		// Access the position attribute to move vertices
		const { position } = meshRef.current.geometry.attributes;

		for (let i = 0; i < position.count; i++) {
			// Get the x and y (which is actually z in 3D space for a floor)
			const x = position.getX(i);
			const y = position.getY(i);

			// Create a complex wave by layering two sine waves
			// Wave 1: Large slow swell
			// Wave 2: Small fast ripple
			const wave1 = Math.sin(x * 0.3 + t * 0.5) * 0.2;
			const wave2 = Math.sin(y * 0.5 + t * 0.8) * 0.1;
			const ripple = Math.sin(Math.sqrt(x * x + y * y) * 0.5 - t) * 0.1;

			// Update the Z (height) of the vertex
			position.setZ(i, wave1 + wave2 + ripple);
		}

		// Required to tell Three.js the geometry changed
		position.needsUpdate = true;

		// Slow rotation to keep the light highlights moving
		meshRef.current.rotation.z = t * 0.05;
	});

	return (
		<mesh
			ref={meshRef}
			rotation={[-Math.PI / 2.5, 0, 0]} // Angled to face the user
			position={[0, -4, -5]} // Positioned at the bottom/back
		>
			<planeGeometry args={geomArgs} />
			<meshPhysicalMaterial
				color="#38b6ff"
				transparent
				opacity={0.4}
				transmission={0.7} // Let the background colors bleed through
				thickness={1} // Give the "water" volume
				roughness={0.1} // Keep it shiny for highlights
				metalness={0.1}
				ior={1.33} // Standard Index of Refraction for water
				clearcoat={1} // Extra layer of shine
				side={THREE.DoubleSide}
			/>
		</mesh>
	);
}
