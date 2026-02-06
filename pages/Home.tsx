  import { Canvas } from '@react-three/fiber';
import { ScrollControls, Scroll, PerspectiveCamera, Environment, ContactShadows } from '@react-three/drei';
import Experience from '@/components/Experience';
import Overlay from '@/components/Overlay';
import CheckoutOverlay from '@/components/CheckoutOverlay';
import { Suspense, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export const Home: React.FC = () => {
  const [isCheckoutOpen, setCheckoutOpen] = useState(false);
  const [selectedSize, setSelectedSize] = useState<'S' | 'M' | 'L'>('M');
  const navigate = useNavigate();

  return (
    <div className="w-full h-screen bg-[#00050a]">
      <Canvas shadows dpr={[1, 2]}>
        <PerspectiveCamera makeDefault position={[0, 0, 8]} fov={35} />
        <color attach="background" args={['#00050a']} />

        <Suspense fallback={null}>
          <Environment preset="city" blur={0.8} />
          <ScrollControls pages={6} damping={0.3}>
            <Experience selectedSize={selectedSize} />
            <Scroll html>
              <Overlay
                onAddToCart={() => setCheckoutOpen(true)}
                selectedSize={selectedSize}
                setSelectedSize={setSelectedSize}
                onGoStore={() => navigate("/store")}
              />
            </Scroll>
          </ScrollControls>
        </Suspense>

        <ambientLight intensity={0.4} />
        <spotLight
          position={[5, 10, 5]}
          angle={0.25}
          penumbra={1}
          intensity={3}
          color="#38bdf8"
          castShadow
          shadow-mapSize={[1024, 1024]}
        />
        <pointLight position={[-10, -10, -10]} intensity={1} color="#0ea5e9" />

        <ContactShadows
          position={[0, -1.5, 0]}
          opacity={0.4}
          scale={10}
          blur={2.5}
          far={4}
        />
      </Canvas>

      {isCheckoutOpen && (
        <CheckoutOverlay
          selectedSize={selectedSize}
          onClose={() => setCheckoutOpen(false)}
        />
      )}
    </div>
  );
};