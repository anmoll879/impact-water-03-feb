import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const WaveMesh = () => {
	const meshRef = useRef<THREE.Mesh>(null!);

	// Custom shader for the liquid effect
	const shaderArgs = useMemo(
		() => ({
			uniforms: {
				uTime: { value: 0 },
				uColor: { value: new THREE.Color("#60a5fa") }, // blue-400
			},
			vertexShader: `
				varying vec2 vUv;
				uniform float uTime;
				void main() {
					vUv = uv;
					vec3 pos = position;
					// Create wave movement
					pos.z += sin(pos.x * 3.0 + uTime) * 0.2;
					pos.z += sin(pos.y * 2.0 + uTime * 0.8) * 0.1;
					gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
				}
			`,
			fragmentShader: `
				varying vec2 vUv;
				uniform vec3 uColor;
				uniform float uTime;
				void main() {
					float alpha = 0.3 + 0.1 * sin(vUv.y * 10.0 + uTime);
					gl_FragColor = vec4(uColor, alpha);
				}
			`,
		}),
		[],
	);

	useFrame((state) => {
		if (meshRef.current) {
			const { uniforms } = meshRef.current
				.material as THREE.ShaderMaterial;
			uniforms.uTime.value = state.clock.getElapsedTime();
		}
	});

	return (
		<mesh
			ref={meshRef}
			rotation={[-Math.PI / 2.5, 0, 0]}
			position={[0, 0, 0]}
		>
			<planeGeometry args={[10, 10, 64, 64]} />
			<shaderMaterial
				args={[shaderArgs]}
				transparent
				side={THREE.DoubleSide}
			/>
		</mesh>
	);
};

export const WaveBackground = () => (
	<div className="absolute inset-0 z-0 pointer-events-none opacity-60">
		<Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
			<ambientLight intensity={0.5} />
			<WaveMesh />
		</Canvas>
	</div>
);
