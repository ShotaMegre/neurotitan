import React, { useState, useEffect, useCallback } from 'react';
import { NeonButton, HologramCard } from '../ui/CyberComponents';
import { Play, RefreshCw } from 'lucide-react';

interface Props {
  onComplete: (score: number) => void;
}

type ColorType = 'RED' | 'BLUE' | 'GREEN' | 'YELLOW';
const COLORS: ColorType[] = ['RED', 'BLUE', 'GREEN', 'YELLOW'];
const COLOR_MAP: Record<ColorType, string> = {
  RED: 'text-red-500',
  BLUE: 'text-blue-500',
  GREEN: 'text-green-500',
  YELLOW: 'text-yellow-400',
};

export const InterferenceBreaker: React.FC<Props> = ({ onComplete }) => {
  const [gameState, setGameState] = useState<'IDLE' | 'PLAYING' | 'FINISHED'>('IDLE');
  const [currentWord, setCurrentWord] = useState<ColorType>('RED');
  const [currentColor, setCurrentColor] = useState<ColorType>('BLUE');
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [totalAttempts, setTotalAttempts] = useState(0);

  const generateRound = useCallback(() => {
    const randomWord = COLORS[Math.floor(Math.random() * COLORS.length)];
    let randomColor = COLORS[Math.floor(Math.random() * COLORS.length)];
    // Ensure mostly mismatching for difficulty, but sometimes matching
    if (Math.random() > 0.8) randomColor = randomWord;
    
    setCurrentWord(randomWord);
    setCurrentColor(randomColor);
  }, []);

  useEffect(() => {
    let interval: number;
    if (gameState === 'PLAYING') {
      interval = window.setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            setGameState('FINISHED');
            onComplete(Math.floor((score / Math.max(1, totalAttempts)) * 100));
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [gameState, score, totalAttempts, onComplete]);

  const handleAnswer = (color: ColorType) => {
    setTotalAttempts(prev => prev + 1);
    if (color === currentColor) {
      setScore(prev => prev + 1);
      // Visual feedback positive
    } else {
      // Visual feedback negative
    }
    generateRound();
  };

  const startGame = () => {
    setScore(0);
    setTotalAttempts(0);
    setTimeLeft(30);
    generateRound();
    setGameState('PLAYING');
  };

  return (
    <HologramCard title="Protocol: Interference Breaker" className="max-w-md mx-auto">
      <div className="text-center mb-8">
        <p className="text-slate-400 mb-2">Select the <span className="font-bold text-white">INK COLOR</span>, not the word.</p>
        <div className="font-mono text-3xl text-cyan-400">
           00:{timeLeft < 10 ? `0${timeLeft}` : timeLeft}
        </div>
      </div>

      {gameState === 'IDLE' || gameState === 'FINISHED' ? (
        <div className="flex flex-col items-center gap-4">
          {gameState === 'FINISHED' && (
             <div className="text-center mb-4">
               <div className="text-4xl font-bold text-white mb-1">{score}</div>
               <div className="text-sm text-slate-400 uppercase tracking-widest">Correct Answers</div>
             </div>
          )}
          <NeonButton onClick={startGame} className="w-full">
            {gameState === 'IDLE' ? 'Start Sequence' : 'Retry Sequence'}
          </NeonButton>
        </div>
      ) : (
        <div className="space-y-12">
          <div className="flex justify-center items-center h-32 bg-slate-950 border border-slate-800 rounded-lg">
            <span className={`text-6xl font-bold tracking-wider ${COLOR_MAP[currentColor]}`}>
              {currentWord}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {COLORS.map((color) => (
              <button
                key={color}
                onClick={() => handleAnswer(color)}
                className="h-16 bg-slate-800 hover:bg-slate-700 border border-slate-600 text-white font-bold rounded active:scale-95 transition-all"
              >
                {color}
              </button>
            ))}
          </div>
        </div>
      )}
    </HologramCard>
  );
};
