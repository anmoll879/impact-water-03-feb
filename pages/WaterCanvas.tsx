import { Canvas } from "@react-three/fiber";
import WaterSurface from "./WaterSurface";

export default function WaterCanvas() {
	return (
		<Canvas
			camera={{ position: [0, 2, 6], fov: 50 }}
			style={{
				position: "absolute",
				inset: 0,
				zIndex: 0,
			}}
		>
			{/* Lighting is VERY important for water */}
			<ambientLight intensity={0.6} />
			<directionalLight position={[5, 10, 5]} intensity={1.2} />

			<WaterSurface />
		</Canvas>
	);
}
