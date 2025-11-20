import React, { useState, useEffect, useCallback } from 'react';
import { NeonButton, HologramCard } from '../ui/CyberComponents';
import { Play, RotateCcw, CheckCircle } from 'lucide-react';

interface Props {
  onComplete: (score: number) => void;
}

export const SchulteGrid: React.FC<Props> = ({ onComplete }) => {
  const [grid, setGrid] = useState<number[]>([]);
  const [nextNumber, setNextNumber] = useState(1);
  const [startTime, setStartTime] = useState<number | null>(null);
  const [elapsed, setElapsed] = useState(0);
  const [gameState, setGameState] = useState<'IDLE' | 'PLAYING' | 'FINISHED'>('IDLE');

  const shuffleGrid = useCallback(() => {
    const numbers = Array.from({ length: 25 }, (_, i) => i + 1);
    for (let i = numbers.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [numbers[i], numbers[j]] = [numbers[j], numbers[i]];
    }
    setGrid(numbers);
  }, []);

  useEffect(() => {
    let interval: number;
    if (gameState === 'PLAYING' && startTime) {
      interval = window.setInterval(() => {
        setElapsed((Date.now() - startTime) / 1000);
      }, 100);
    }
    return () => clearInterval(interval);
  }, [gameState, startTime]);

  const startGame = () => {
    shuffleGrid();
    setNextNumber(1);
    setStartTime(Date.now());
    setElapsed(0);
    setGameState('PLAYING');
  };

  const handleNumberClick = (num: number) => {
    if (gameState !== 'PLAYING') return;

    if (num === nextNumber) {
      if (num === 25) {
        setGameState('FINISHED');
        onComplete(Math.max(0, 100 - elapsed)); // Simple score calculation
      } else {
        setNextNumber(prev => prev + 1);
      }
    } else {
      // Penalty visual or sound could go here
    }
  };

  return (
    <HologramCard title="Protocol: Schulte Grid" className="max-w-2xl mx-auto">
      <div className="text-center mb-6">
        <p className="text-slate-400 mb-4">
          Fixate your vision on the center. Use peripheral vision to locate numbers 1-25 in ascending order. 
          <span className="block text-cyan-500 mt-1 text-sm">Target: Under 25 seconds.</span>
        </p>
        <div className="font-mono text-3xl text-cyan-400 mb-4">
          {elapsed.toFixed(1)}s
        </div>
      </div>

      {gameState === 'IDLE' && (
         <div className="flex justify-center h-64 items-center border border-dashed border-cyan-900 bg-slate-950/50">
            <NeonButton onClick={startGame}>
              <span className="flex items-center gap-2"><Play size={16} /> Initialize Grid</span>
            </NeonButton>
         </div>
      )}

      {gameState === 'PLAYING' && (
        <div className="grid grid-cols-5 gap-2 select-none relative">
          {/* Center Fixation Point Helper */}
          <div className="absolute top-1/2 left-1/2 w-2 h-2 bg-red-500 rounded-full transform -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-50 z-10"></div>
          
          {grid.map((num) => (
            <button
              key={num}
              onMouseDown={() => handleNumberClick(num)}
              className={`
                aspect-square flex items-center justify-center text-xl md:text-2xl font-bold font-mono rounded
                transition-all duration-75
                ${num < nextNumber 
                  ? 'bg-cyan-900/20 text-cyan-800 border border-cyan-900/30' 
                  : 'bg-slate-800 text-cyan-100 border border-slate-700 hover:bg-cyan-900/50 hover:border-cyan-500 active:scale-95'
                }
              `}
            >
              {num}
            </button>
          ))}
        </div>
      )}

      {gameState === 'FINISHED' && (
        <div className="text-center py-10">
          <CheckCircle size={64} className="mx-auto text-green-400 mb-4" />
          <h3 className="text-2xl text-white mb-2">Protocol Complete</h3>
          <p className="text-cyan-400 font-mono text-xl mb-6">Time: {elapsed.toFixed(2)}s</p>
          <NeonButton onClick={startGame}>
             <span className="flex items-center gap-2"><RotateCcw size={16} /> Restart</span>
          </NeonButton>
        </div>
      )}
    </HologramCard>
  );
};
