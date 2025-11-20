import React from 'react';
import { NeonButton } from './ui/CyberComponents';
import { Brain, Zap, Eye, Activity } from 'lucide-react';

interface Props {
  onStart: () => void;
}

export const Landing: React.FC<Props> = ({ onStart }) => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] -z-10" />
      
      {/* Hero Content */}
      <div className="text-center max-w-4xl px-6 z-10">
        <div className="mb-8 relative inline-block animate-float">
           <Brain size={96} className="text-cyan-400 drop-shadow-[0_0_15px_rgba(34,211,238,0.5)]" />
           <div className="absolute inset-0 bg-cyan-500 blur-3xl opacity-20 rounded-full" />
        </div>
        
        <h1 className="text-6xl md:text-8xl font-bold mb-6 neon-text tracking-tighter">
          NEURO<span className="text-cyan-400">TITAN</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-slate-300 mb-8 font-light tracking-wide">
          Slow down time. See the invisible. <span className="text-white font-bold border-b border-cyan-500">Architect your reality.</span>
        </p>
        
        <p className="text-slate-500 mb-12 max-w-2xl mx-auto">
          The 8-step cognitive protocol used by special forces, CEOs, and visionaries to enter deep flow states in under 20 minutes.
        </p>

        <NeonButton onClick={onStart} className="text-xl px-10 py-5">
           [ INITIALIZE NEURAL LINK ]
        </NeonButton>
      </div>

      {/* Social Proof / Features */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20 px-6 max-w-6xl z-10">
        <div className="bg-slate-900/50 p-6 border border-slate-800 rounded backdrop-blur text-center">
          <Zap className="mx-auto text-yellow-400 mb-4" size={32} />
          <h3 className="font-bold text-white mb-2">Flow State</h3>
          <p className="text-sm text-slate-400">Access alpha waves in 20 seconds via fractal visual hypnosis.</p>
        </div>
        <div className="bg-slate-900/50 p-6 border border-slate-800 rounded backdrop-blur text-center">
          <Eye className="mx-auto text-cyan-400 mb-4" size={32} />
          <h3 className="font-bold text-white mb-2">Predator Vision</h3>
          <p className="text-sm text-slate-400">Expand peripheral awareness with Spetsnaz-grade grid training.</p>
        </div>
        <div className="bg-slate-900/50 p-6 border border-slate-800 rounded backdrop-blur text-center">
          <Activity className="mx-auto text-green-400 mb-4" size={32} />
          <h3 className="font-bold text-white mb-2">Cognitive Speed</h3>
          <p className="text-sm text-slate-400">Break automatic thinking patterns with interference protocols.</p>
        </div>
      </div>
    </div>
  );
};
