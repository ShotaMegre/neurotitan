import React, { useState } from 'react';
import { ExerciseType, ExerciseConfig, ViewState, UserStats } from '../types';
import { HologramCard } from './ui/CyberComponents';
import { 
  Eye, Activity, Clock, Zap, Edit3, Brain, 
  Type, Shuffle 
} from 'lucide-react';
import { 
  ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid 
} from 'recharts';

// Exercise Mappings
import { SchulteGrid } from './exercises/SchulteGrid';
import { InterferenceBreaker } from './exercises/InterferenceBreaker';
import { TheArchitect } from './exercises/TheArchitect';
import { ChronosReader, FractalState, NeuralRewire, PhantomTyper } from './exercises/SimpleExercises';
import { HemisphericSync } from './exercises/HemisphericSync';

const EXERCISES: ExerciseConfig[] = [
  { id: ExerciseType.CHRONOS_READER, title: "Chronos Reader", description: "Reverse linear reading patterns.", duration: "3:00", icon: "Clock", color: "text-blue-400" },
  { id: ExerciseType.SCHULTE_GRID, title: "Schulte Grid", description: "Peripheral vision expansion.", duration: "0:25", icon: "Eye", color: "text-cyan-400" },
  { id: ExerciseType.FRACTAL_STATE, title: "Fractal State", description: "Visual alpha wave induction.", duration: "1:00", icon: "Zap", color: "text-purple-400" },
  { id: ExerciseType.INTERFERENCE_BREAKER, title: "Interference Breaker", description: "Override cognitive dissonance.", duration: "2:00", icon: "Activity", color: "text-red-400" },
  { id: ExerciseType.NEURAL_REWIRE, title: "Neural Rewire", description: "Non-dominant motor skills.", duration: "5:00", icon: "Edit3", color: "text-yellow-400" },
  { id: ExerciseType.PHANTOM_TYPER, title: "Phantom Typer", description: "Blind motor memory sync.", duration: "3:00", icon: "Type", color: "text-white" },
  { id: ExerciseType.HEMISPHERIC_SYNC, title: "Hemispheric Sync", description: "L/R brain coordination.", duration: "2:00", icon: "Shuffle", color: "text-orange-400" },
  { id: ExerciseType.THE_ARCHITECT, title: "The Architect", description: "Non-linear strategic logic.", duration: "5:00", icon: "Brain", color: "text-green-400" },
];

interface Props {
  onNavigate: (view: ViewState) => void;
}

const IconMap: Record<string, React.ElementType> = {
  Clock, Eye, Zap, Activity, Edit3, Type, Shuffle, Brain
};

export const Dashboard: React.FC<Props> = ({ onNavigate }) => {
  const [activeExercise, setActiveExercise] = useState<ExerciseType | null>(null);
  const [stats, setStats] = useState<UserStats>({
    streak: 7,
    neuroScore: 84,
    completedToday: [],
    history: [
      { date: 'Mon', score: 65 },
      { date: 'Tue', score: 72 },
      { date: 'Wed', score: 70 },
      { date: 'Thu', score: 78 },
      { date: 'Fri', score: 81 },
      { date: 'Sat', score: 84 },
    ]
  });

  const handleExerciseComplete = (score?: number) => {
    if (activeExercise && !stats.completedToday.includes(activeExercise)) {
      setStats(prev => ({
        ...prev,
        completedToday: [...prev.completedToday, activeExercise],
        neuroScore: Math.min(100, prev.neuroScore + 2)
      }));
    }
    setActiveExercise(null);
  };

  const renderExercise = () => {
    switch(activeExercise) {
      case ExerciseType.SCHULTE_GRID: return <SchulteGrid onComplete={handleExerciseComplete} />;
      case ExerciseType.INTERFERENCE_BREAKER: return <InterferenceBreaker onComplete={handleExerciseComplete} />;
      case ExerciseType.THE_ARCHITECT: return <TheArchitect />; // Has internal reset
      case ExerciseType.CHRONOS_READER: return <ChronosReader />;
      case ExerciseType.FRACTAL_STATE: return <FractalState />;
      case ExerciseType.NEURAL_REWIRE: return <NeuralRewire />;
      case ExerciseType.PHANTOM_TYPER: return <PhantomTyper />;
      case ExerciseType.HEMISPHERIC_SYNC: return <HemisphericSync />;
      default: return null;
    }
  };

  if (activeExercise) {
    return (
      <div className="container mx-auto p-6 min-h-screen flex flex-col">
        <button 
          onClick={() => setActiveExercise(null)}
          className="self-start mb-6 text-cyan-500 hover:text-cyan-300 font-mono flex items-center gap-2"
        >
          &lt; RETURN TO CIRCUIT
        </button>
        <div className="flex-grow flex items-center justify-center">
          <div className="w-full">
            {renderExercise()}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6 animate-fade-in">
      <header className="flex justify-between items-end mb-12 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-4xl font-bold neon-text text-white">DAILY CIRCUIT</h1>
          <p className="text-slate-400 font-mono">Protocol Status: {stats.completedToday.length}/{EXERCISES.length} Modules</p>
        </div>
        <div className="text-right hidden md:block">
          <div className="text-sm text-slate-500 uppercase tracking-widest">Neuro-Score</div>
          <div className="text-4xl font-bold text-cyan-400">{stats.neuroScore}</div>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Main Circuit Grid */}
        <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
          {EXERCISES.map((ex) => {
            const Icon = IconMap[ex.icon];
            const isDone = stats.completedToday.includes(ex.id);
            
            return (
              <div 
                key={ex.id}
                onClick={() => setActiveExercise(ex.id)}
                className={`
                  relative group cursor-pointer p-5 border bg-slate-900/50 backdrop-blur transition-all duration-300
                  ${isDone ? 'border-green-900/50 opacity-50' : 'border-cyan-900/30 hover:border-cyan-500 hover:shadow-[0_0_15px_rgba(6,182,212,0.15)]'}
                `}
              >
                <div className="flex items-start justify-between mb-3">
                  <Icon className={`${ex.color} ${isDone ? 'text-slate-600' : ''}`} size={24} />
                  <span className="font-mono text-xs text-slate-500">{ex.duration}</span>
                </div>
                <h3 className={`font-bold text-lg mb-1 ${isDone ? 'text-slate-500 line-through' : 'text-slate-200 group-hover:text-cyan-300'}`}>
                  {ex.title}
                </h3>
                <p className="text-xs text-slate-500 line-clamp-1">{ex.description}</p>
                
                {!isDone && (
                  <div className="absolute inset-0 border border-cyan-500/0 group-hover:border-cyan-500/50 transition-all duration-500 pointer-events-none" />
                )}
              </div>
            );
          })}
        </div>

        {/* Stats Sidebar */}
        <div className="space-y-6">
          <HologramCard title="Performance">
            <div className="h-48 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={stats.history}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis dataKey="date" stroke="#64748b" tick={{fontSize: 10}} />
                  <YAxis stroke="#64748b" tick={{fontSize: 10}} domain={[0, 100]} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#06b6d4' }}
                    itemStyle={{ color: '#22d3ee' }}
                  />
                  <Line type="monotone" dataKey="score" stroke="#22d3ee" strokeWidth={2} dot={{ fill: '#06b6d4' }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </HologramCard>

          <HologramCard title="Current Streak">
             <div className="flex items-center justify-between">
                <div className="text-5xl font-bold text-white">{stats.streak}</div>
                <div className="text-right">
                   <div className="text-sm text-slate-400">DAYS ACTIVE</div>
                   <div className="text-xs text-cyan-600">Myelin Sheath Forming</div>
                </div>
             </div>
          </HologramCard>
        </div>
      </div>
    </div>
  );
};
