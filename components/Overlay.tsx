import React from 'react';
import { useScroll } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { ShoppingBag, CheckCircle2, ShieldCheck, Zap, Recycle, Leaf, Droplets } from 'lucide-react';
import * as THREE from 'three';

interface OverlayProps {
  onAddToCart: () => void;
  selectedPack: number;
  setSelectedPack: (pack: number) => void;
   onGoStore: () => void;
}

const Overlay: React.FC<OverlayProps> = ({ 
  onAddToCart,
  selectedPack,
  setSelectedPack,
   onGoStore
}) => {
  const scroll = useScroll();
  const [opacity, setOpacity] = React.useState({ s1: 0, s2: 0, s3: 0, s4: 0, shop: 0 });

  useFrame(() => {
    const offset = scroll.offset;
    setOpacity({
      s1: 1 - Math.min(1, offset * 8),
      s2: THREE.MathUtils.smoothstep(offset, 0.1, 0.15) * (1 - THREE.MathUtils.smoothstep(offset, 0.25, 0.3)),
      s3: THREE.MathUtils.smoothstep(offset, 0.35, 0.4) * (1 - THREE.MathUtils.smoothstep(offset, 0.5, 0.55)),
      s4: THREE.MathUtils.smoothstep(offset, 0.55, 0.6) * (1 - THREE.MathUtils.smoothstep(offset, 0.65, 0.7)),
      shop: THREE.MathUtils.smoothstep(offset, 0.7, 0.75),
    });
  });

  const packOptions = [6, 12, 18, 24];

  return (
    <div className="w-screen select-none">
      {/* Header */}
      <header className="fixed top-0 left-0 w-full p-8 flex justify-between items-center z-50">
        <h1 className="text-2xl font-bold tracking-[0.2em] uppercase">IMPACT.</h1>
        <div className="flex gap-8 text-xs font-medium tracking-widest uppercase opacity-60">
          <span className="hover:opacity-100 transition-opacity cursor-pointer">Our Mission</span>
          <span className="hover:opacity-100 transition-opacity cursor-pointer">Sustainability</span>
          <span className="hover:opacity-100 transition-opacity cursor-pointer">Store</span>
        </div>
      </header>

      {/* Section 1: Intro */}
      <section className="h-screen flex flex-col items-center justify-center p-10 text-center" style={{ opacity: opacity.s1 }}>
        <h2 className="text-6xl md:text-8xl font-black tracking-tight mb-4 uppercase">Every drop, <br/>A Difference.</h2>
        <p className="text-lg md:text-xl font-light opacity-60 tracking-[0.3em] max-w-2xl uppercase">Refresh the Planet with Sustainable Hydration.</p>
      </section>

      {/* Section 2: The Problem */}
      <section className="h-screen flex flex-col items-center justify-center p-10 text-center" style={{ opacity: opacity.s2 }}>
        <h2 className="text-4xl md:text-6xl font-black tracking-tight mb-4 uppercase">The Plastic Crisis.</h2>
        <p className="text-lg font-light opacity-80 tracking-widest uppercase max-w-xl">Millions of microplastics enter our water every day. It's time to choose better packaging.</p>
      </section>

      {/* Section 3: Filtration & Purity */}
      <section className="h-screen flex flex-col items-end justify-center p-20 text-right" style={{ opacity: opacity.s3 }}>
        <div className="max-w-md">
            <h2 className="text-5xl font-black tracking-tighter mb-6 uppercase">Added Minerals</h2>
            <div className="space-y-4 text-sm tracking-widest font-medium opacity-70 uppercase">
                <p>Magnesium, Sodium, and Potassium.</p>
                <p>Purified through multi-stage systems.</p>
                <p>Packaged in 100% recyclable cartons.</p>
                <p>FSC Certified Paper-based material.</p>
            </div>
        </div>
      </section>

      {/* Section 4: Reveal Text */}
      <section className="h-screen flex flex-col items-center justify-center p-10 text-center" style={{ opacity: opacity.s4 }}>
        <h2 className="text-4xl md:text-6xl font-black tracking-tight mb-4 uppercase">See the difference <br/>Every sip makes.</h2>
        <p className="text-lg font-light opacity-80 tracking-widest uppercase">Carton-fresh purity.</p>
      </section>

      {/* Section 5: E-commerce Interface */}
      <section className="h-screen flex flex-col items-center justify-end md:justify-center p-10 z-40" style={{ opacity: opacity.shop }}>
        <div className="bg-white/5 backdrop-blur-3xl border border-white/10 p-10 md:p-16 rounded-[40px] max-w-5xl w-full flex flex-col md:flex-row items-center gap-12 mb-12">
            <div className="flex-1 text-center md:text-left">
                <div className="flex items-center gap-2 text-cyan-400 text-xs font-bold uppercase tracking-widest mb-4">
                    <Droplets size={14} />
                    <span>Pure. Sustainable. Impactful.</span>
                </div>
                <h2 className="text-4xl md:text-5xl font-black mb-4 uppercase tracking-tighter">Impact Water Carton</h2>
                <p className="text-white/60 font-light mb-8 leading-relaxed max-w-md">
                    Impact Water is a premium sustainable carton brand committed to reducing plastic waste through paper-based packaging. 100% Recyclable. BPA Free. Available in convenient 500ml cartons in packs of 6, 12, 18, or 24.
                </p>
                
                {/* Pack Size Selection */}
                <div className="mb-8">
                  <h3 className="text-sm font-bold tracking-widest uppercase opacity-70 mb-3">Select Pack Size</h3>
                  <div className="flex flex-wrap gap-3">
                      {packOptions.map(pack => (
                          <button 
                              key={pack}
                              onClick={() => setSelectedPack(pack)}
                              className={`px-6 py-4 rounded-full border flex items-center justify-center text-sm font-bold tracking-widest transition-all ${
                                  selectedPack === pack 
                                  ? 'bg-cyan-500/20 text-cyan-300 border-cyan-400' 
                                  : 'bg-transparent text-white border-white/20 hover:border-white/50'
                              }`}
                          >
                              {pack} Carton Pack
                          </button>
                      ))}
                  </div>
                  <p className="text-xs opacity-50 mt-3">Each carton contains 500ml of pure, mineral-enriched water</p>
                </div>
                
                {/* Add to Cart Button */}
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:gap-6">
                    <button 
                        onClick={onGoStore}
                        className="w-full bg-cyan-500 text-black py-4 px-8 rounded-full font-black uppercase tracking-widest text-xs flex items-center justify-center gap-3 hover:bg-white transition-all transform hover:scale-105"
                    >
                        <ShoppingBag size={18} />
                        Get Your Carton
                    </button>
                </div>
            </div>

            <div className="hidden md:flex flex-col gap-8 text-[10px] tracking-[0.2em] uppercase opacity-60 font-bold border-l border-white/10 pl-12">
                <div className="flex items-center gap-4"><Recycle size={20} className="text-cyan-400"/> 100% Recyclable Packaging</div>
                <div className="flex items-center gap-4"><Leaf size={20} className="text-green-400"/> FSC Certified Material</div>
                <div className="flex items-center gap-4"><ShieldCheck size={20} className="text-blue-400"/> Pure Added Minerals</div>
                <div className="flex items-center gap-4"><Zap size={20} className="text-yellow-400"/> Lower Carbon Footprint</div>
                <div className="flex items-center gap-4"><CheckCircle2 size={20} className="text-purple-400"/> Convenient Pack Sizes</div>
            </div>
        </div>
      </section>

      <div className="h-[20vh]" />
    </div>
  );
};

export default Overlay;