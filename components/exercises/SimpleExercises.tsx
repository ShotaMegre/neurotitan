import React, { useState, useEffect, useRef } from 'react';
import { HologramCard, NeonButton, CyberInput } from '../ui/CyberComponents';
import { generateTyperPrompt } from '../../services/geminiService';
import { Camera, Eye, RefreshCw } from 'lucide-react';

// --- Chronos Reader ---
export const ChronosReader: React.FC = () => {
  const [input, setInput] = useState('');
  const [mode, setMode] = useState<'WORD' | 'LETTER'>('WORD');
  const [output, setOutput] = useState('');

  useEffect(() => {
    if (!input) {
      setOutput('');
      return;
    }
    if (mode === 'WORD') {
      setOutput(input.split(' ').reverse().join(' '));
    } else {
      // Advanced: Reverse letters in words, but keep word order? Or full reverse? 
      // Transcript says "flips text letter by letter". Let's do full string reverse for "Pro"
      setOutput(input.split('').reverse().join(''));
    }
  }, [input, mode]);

  return (
    <HologramCard title="Protocol: Chronos Reader">
      <div className="space-y-4">
        <div className="flex gap-4 mb-4">
          <button onClick={() => setMode('WORD')} className={`text-sm ${mode === 'WORD' ? 'text-cyan-400 underline' : 'text-slate-500'}`}>Mode A: Reverse Words</button>
          <button onClick={() => setMode('LETTER')} className={`text-sm ${mode === 'LETTER' ? 'text-cyan-400 underline' : 'text-slate-500'}`}>Mode B: Reverse Reality</button>
        </div>
        <textarea 
          className="w-full h-24 bg-slate-950 border border-slate-700 text-slate-300 p-3 rounded focus:border-cyan-500 outline-none"
          placeholder="Paste text here to deconstruct time..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <div className="p-4 bg-slate-900 border border-cyan-900/50 min-h-[100px] text-cyan-100 font-mono text-lg">
          {output || <span className="text-slate-600 italic">Waiting for input...</span>}
        </div>
      </div>
    </HologramCard>
  );
};

// --- Fractal State ---
export const FractalState: React.FC = () => {
  return (
    <HologramCard title="Protocol: The Fractal State" className="h-full">
      <div className="relative w-full aspect-video bg-black overflow-hidden border border-cyan-900 group">
        {/* Using a CSS-only fractal-like animation to avoid heavy assets */}
        <div className="absolute inset-0 flex items-center justify-center opacity-60 group-hover:opacity-100 transition-opacity duration-1000">
           <div className="w-[200%] h-[200%] bg-[conic-gradient(from_0deg,theme(colors.cyan.900),theme(colors.slate.900),theme(colors.purple.900),theme(colors.cyan.900))] animate-spin-slow" />
           <div className="absolute inset-0 bg-[radial-gradient(circle,transparent_20%,#020617_70%)]" />
        </div>
        <div className="absolute inset-0 flex items-center justify-center">
           <div className="w-32 h-32 border-4 border-cyan-500/30 rounded-full animate-pulse-fast flex items-center justify-center">
              <div className="w-2 h-2 bg-white rounded-full shadow-[0_0_10px_white]" />
           </div>
        </div>
        <div className="absolute bottom-4 left-0 right-0 text-center text-cyan-200 font-mono text-sm">
          Breathe. Focus on the center. 20 Seconds.
        </div>
      </div>
    </HologramCard>
  );
};

// --- Phantom Typer ---
export const PhantomTyper: React.FC = () => {
  const [targetText, setTargetText] = useState('');
  const [userInput, setUserInput] = useState('');
  const [isHidden, setIsHidden] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const init = async () => {
    setIsLoading(true);
    const text = await generateTyperPrompt();
    setTargetText(text);
    setUserInput('');
    setIsHidden(true);
    setIsFinished(false);
    setIsLoading(false);
  };

  const check = () => {
    setIsHidden(false);
    setIsFinished(true);
  };

  return (
    <HologramCard title="Protocol: Phantom Typer">
      {!targetText ? (
        <div className="text-center py-8">
          <NeonButton onClick={init} disabled={isLoading}>
            {isLoading ? 'Loading Protocol...' : 'Initiate Blind Typing'}
          </NeonButton>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="p-4 bg-slate-800 rounded border-l-4 border-cyan-500">
            <p className="text-slate-300 text-sm mb-1">Memorize & Type:</p>
            <p className="text-lg font-serif italic text-white">"{targetText}"</p>
          </div>

          <div className="relative">
            <input 
              type="text"
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              className={`w-full p-4 bg-black border-2 border-slate-700 focus:border-cyan-500 text-lg font-mono outline-none transition-all ${isHidden ? 'text-black bg-slate-900 select-none' : 'text-cyan-400'}`}
              placeholder="Type here..."
              autoFocus
              onKeyDown={(e) => e.key === 'Enter' && check()}
              disabled={isFinished}
            />
            {isHidden && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <Eye size={24} className="text-slate-600" />
              </div>
            )}
          </div>

          {isFinished ? (
            <div className="space-y-4 animate-fade-in">
               <div className="text-sm font-mono text-slate-400">
                 Accuracy: {targetText === userInput ? <span className="text-green-400">100% SYNCHRONIZED</span> : <span className="text-red-400">MISMATCH DETECTED</span>}
               </div>
               {targetText !== userInput && (
                 <div className="text-xs text-red-400">
                   Expected: {targetText}<br/>
                   Reality: {userInput}
                 </div>
               )}
               <NeonButton onClick={init} className="w-full">Next Sequence</NeonButton>
            </div>
          ) : (
            <NeonButton onClick={check} className="w-full">Reveal Reality</NeonButton>
          )}
        </div>
      )}
    </HologramCard>
  );
};

// --- Neural Rewire (Upload) ---
export const NeuralRewire: React.FC = () => {
  const [image, setImage] = useState<string | null>(null);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const reader = new FileReader();
      reader.onload = (ev) => setImage(ev.target?.result as string);
      reader.readAsDataURL(e.target.files[0]);
    }
  };

  return (
    <HologramCard title="Protocol: Neural Rewire">
      <div className="text-center space-y-6">
        <p className="text-slate-400">
          Write the following phrase with your <strong className="text-white">non-dominant hand</strong> on paper.
        </p>
        <div className="p-4 bg-slate-950 border border-dashed border-slate-700 rounded">
          <p className="font-serif text-xl text-cyan-200 italic">"I am the architect of my own evolution."</p>
        </div>
        
        <div className="flex justify-center">
          <label className="cursor-pointer">
            <input type="file" className="hidden" accept="image/*" onChange={handleFile} />
            <div className="w-64 h-40 bg-slate-900 border-2 border-slate-700 hover:border-cyan-500 rounded flex flex-col items-center justify-center gap-2 transition-colors">
              {image ? (
                <img src={image} alt="Upload" className="h-full w-full object-cover rounded" />
              ) : (
                <>
                  <Camera size={32} className="text-slate-500" />
                  <span className="text-slate-500 text-sm">Upload Proof</span>
                </>
              )}
            </div>
          </label>
        </div>
        {image && (
             <div className="text-green-400 text-sm font-mono flex items-center justify-center gap-2">
               <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
               Neuro-plasticity event recorded.
             </div>
        )}
      </div>
    </HologramCard>
  );
};
