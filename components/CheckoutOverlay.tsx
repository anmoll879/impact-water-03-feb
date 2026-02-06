
import React from 'react';
import { X, ArrowRight, CreditCard, ShieldCheck } from 'lucide-react';

interface CheckoutProps {
  selectedSize: 'S' | 'M' | 'L';
  onClose: () => void;
}

const CheckoutOverlay: React.FC<CheckoutProps> = ({ selectedSize, onClose }) => {
  const priceMap = { S: '₹20.00', M: '₹40.00', L: '₹60.00' };
  const mlMap = { S: '500ml', M: '750ml', L: '1000ml' };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10">
      <div className="absolute inset-0 bg-[#00050a]/95 backdrop-blur-xl" onClick={onClose} />
      
      <div className="relative bg-[#050b14] border border-white/10 w-full max-w-5xl rounded-[40px] overflow-hidden flex flex-col md:flex-row shadow-2xl animate-in fade-in zoom-in duration-300">
        
        {/* Visual Side */}
        <div className="w-full md:w-1/2 bg-gradient-to-br from-cyan-900/40 to-black p-12 flex flex-col justify-between items-center text-center">
            <button onClick={onClose} className="absolute top-8 left-8 p-3 bg-white/5 hover:bg-white/10 rounded-full transition-colors">
                <X size={20} className="text-white/60" />
            </button>

            <div className="flex-1 flex flex-col items-center justify-center">
                <div className="w-48 h-64 bg-cyan-500 rounded-3xl shadow-2xl mb-8 flex items-center justify-center relative overflow-hidden">
                   <div className="absolute inset-0 bg-gradient-to-t from-blue-900/50 to-transparent" />
                   <h1 className="text-white font-black text-4xl transform -rotate-90">IMPACT.</h1>
                </div>
                <h2 className="text-3xl font-black tracking-tight uppercase mb-2">Impact Water ({selectedSize})</h2>
                <p className="text-cyan-400 font-bold tracking-widest text-xs uppercase mb-6">{mlMap[selectedSize]} Carton</p>
                <div className="flex items-center gap-4 text-[10px] tracking-[0.3em] uppercase opacity-40">
                    <span>Recyclable Paper</span>
                    <span>•</span>
                    <span>BPA Free</span>
                    <span>•</span>
                    <span>Impact Focused</span>
                </div>
            </div>

            <div className="flex items-center gap-3 text-xs tracking-widest uppercase text-white/40">
                <ShieldCheck size={14} className="text-cyan-400" />
                SECURE CHECKOUT BY IMPACT CORE
            </div>
        </div>

        {/* Form Side */}
        <div className="w-full md:w-1/2 p-12 md:p-20 bg-black flex flex-col justify-center">
            <h3 className="text-2xl font-black mb-10 uppercase tracking-widest">Hydration Details</h3>
            
            <div className="space-y-6">
                <div>
                    <label className="block text-[10px] uppercase tracking-[0.2em] text-white/40 mb-2">Email for Impact Updates</label>
                    <input type="email" placeholder="impact@world.com" className="w-full bg-white/5 border border-white/10 p-4 rounded-xl text-white outline-none focus:border-cyan-400 transition-colors" />
                </div>
                
                <div>
                    <label className="block text-[10px] uppercase tracking-[0.2em] text-white/40 mb-2">Delivery Location</label>
                    <div className="grid grid-cols-2 gap-4">
                        <input type="text" placeholder="First Name" className="w-full bg-white/5 border border-white/10 p-4 rounded-xl text-white outline-none focus:border-cyan-400 transition-colors" />
                        <input type="text" placeholder="Last Name" className="w-full bg-white/5 border border-white/10 p-4 rounded-xl text-white outline-none focus:border-cyan-400 transition-colors" />
                    </div>
                </div>

                <div className="pt-6 border-t border-white/10 flex items-center justify-between mb-8">
                    <div className="flex flex-col">
                        <span className="text-[10px] uppercase tracking-widest text-white/40">Investment in Purity</span>
                        <span className="text-3xl font-light">{priceMap[selectedSize]}</span>
                    </div>
                    <div className="flex gap-2">
                        <div className="p-2 bg-white/5 rounded-lg opacity-40"><CreditCard size={20} /></div>
                        <div className="p-2 bg-white/5 rounded-lg opacity-40"><ArrowRight size={20} /></div>
                    </div>
                </div>

                <button className="w-full bg-white text-black py-5 rounded-2xl font-black uppercase tracking-[0.2em] text-xs transition-all flex items-center justify-center gap-3 group hover:bg-cyan-500">
                    Join the Impact
                    <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </button>
            </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutOverlay;
