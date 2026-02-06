import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

type BubbleProps = {
	speed: number;
	x: number;
	z: number;
	size: number;
};

export default function Bubble({ speed, x, z, size }: BubbleProps) {
	const meshRef = useRef<THREE.Mesh>(null!);

	// Stagger the horizontal "wobble" phase so they don't move in sync
	const phase = useMemo(() => Math.random() * Math.PI * 2, []);
	const initialY = useMemo(() => Math.random() * 12 - 6, []);

	useFrame((state) => {
		const t = state.clock.getElapsedTime();

		// 1. Constant upward movement
		meshRef.current.position.y += speed;

		// 2. Complex Wobble: Combined Sine waves for organic movement
		meshRef.current.position.x = x + Math.sin(t + phase) * 0.3;
		meshRef.current.position.z = z + Math.cos(t + phase * 0.5) * 0.2;

		// 3. Subtle Squashing: Bubbles aren't perfectly rigid
		const wobbleScale = 1 + Math.sin(t * 2 + phase) * 0.05;
		meshRef.current.scale.set(wobbleScale, 1 / wobbleScale, wobbleScale);

		// Reset position
		if (meshRef.current.position.y > 7) {
			meshRef.current.position.y = -7;
		}
	});

	return (
		<mesh ref={meshRef} position={[x, initialY, z]}>
			<sphereGeometry args={[size, 64, 64]} />
			<meshPhysicalMaterial
				transparent
				transmission={1}
				thickness={0.5}
				roughness={0.05}
				envMapIntensity={1.5}
				clearcoat={1}
				clearcoatRoughness={0.1}
				iridescence={1}
				iridescenceIOR={1.3}
				iridescenceThicknessRange={[100, 400]}
				color="#ffffff"
			/>
		</mesh>
	);
}
