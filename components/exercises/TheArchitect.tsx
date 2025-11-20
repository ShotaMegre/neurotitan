import React, { useState } from 'react';
import { NeonButton, HologramCard, CyberInput } from '../ui/CyberComponents';
import { generateArchitectStrategy } from '../../services/geminiService';
import { BrainCircuit, ChevronRight, Save } from 'lucide-react';

export const TheArchitect: React.FC = () => {
  const [step, setStep] = useState(0);
  const [problem, setProblem] = useState('');
  const [ladders, setLadders] = useState<string[]>(['', '', '', '', '']);
  const [isGenerating, setIsGenerating] = useState(false);
  const [strategyCard, setStrategyCard] = useState<string | null>(null);

  const handleNext = () => {
    if (step < 5) setStep(step + 1);
  };

  const handleLadderChange = (index: number, value: string) => {
    const newLadders = [...ladders];
    newLadders[index] = value;
    setLadders(newLadders);
  };

  const handleSynthesize = async () => {
    setIsGenerating(true);
    const card = await generateArchitectStrategy(problem, ladders);
    setStrategyCard(card);
    setIsGenerating(false);
    setStep(6);
  };

  return (
    <HologramCard title="Protocol: The Architect" className="max-w-3xl mx-auto">
      <div className="min-h-[400px] flex flex-col">
        {step === 0 && (
          <div className="space-y-6 animate-fade-in">
            <h3 className="text-xl font-mono text-cyan-300">Step 1: Define the Friction</h3>
            <p className="text-slate-400">Identify a current limitation, problem, or desire.</p>
            <CyberInput 
              placeholder="e.g., I am stuck at my current income level."
              value={problem}
              onChange={(e) => setProblem(e.target.value)}
            />
            <div className="flex justify-end">
              <NeonButton onClick={handleNext} disabled={!problem}>
                 Initialize Logic Ladder <ChevronRight className="inline ml-2" size={16}/>
              </NeonButton>
            </div>
          </div>
        )}

        {step >= 1 && step <= 5 && (
          <div className="space-y-6 animate-fade-in">
            <h3 className="text-xl font-mono text-cyan-300">Level {step}: The "What If" Expansion</h3>
            <div className="text-sm text-slate-500 mb-4">Previous: {step === 1 ? problem : ladders[step-2]}</div>
            
            <p className="text-slate-400">
              {step === 1 && "Challenge the premise. What if the opposite were true?"}
              {step === 2 && "What if this change triggered a positive domino effect?"}
              {step === 3 && "What if you reorganized your environment around this?"}
              {step === 4 && "What if you scaled this approach 10x?"}
              {step === 5 && "What if your reality has already shifted?"}
            </p>

            <CyberInput 
              placeholder="Enter your What If scenario..."
              value={ladders[step-1]}
              onChange={(e) => handleLadderChange(step-1, e.target.value)}
              autoFocus
            />

            <div className="flex justify-between items-center mt-8">
               <span className="font-mono text-slate-600">Depth: {step * 20}%</span>
               {step < 5 ? (
                 <NeonButton onClick={handleNext} disabled={!ladders[step-1]}>Next Level</NeonButton>
               ) : (
                 <NeonButton onClick={handleSynthesize} disabled={!ladders[step-1] || isGenerating}>
                   {isGenerating ? 'Synthesizing...' : 'Construct Reality'}
                 </NeonButton>
               )}
            </div>
          </div>
        )}

        {step === 6 && strategyCard && (
          <div className="space-y-6 animate-fade-in">
            <div className="flex items-center gap-3 text-cyan-400 mb-4">
              <BrainCircuit size={24} />
              <h3 className="text-xl font-bold uppercase">Strategy Card Generated</h3>
            </div>
            
            <div className="bg-slate-950 border border-cyan-900 p-6 rounded font-mono text-sm leading-relaxed whitespace-pre-wrap text-cyan-100 shadow-inner">
              {strategyCard}
            </div>

            <div className="flex justify-center gap-4">
              <NeonButton onClick={() => {
                setStep(0);
                setProblem('');
                setLadders(['','','','','']);
                setStrategyCard(null);
              }} variant="primary">
                New Architecture
              </NeonButton>
            </div>
          </div>
        )}
      </div>
    </HologramCard>
  );
};
