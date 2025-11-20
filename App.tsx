import React, { useState } from 'react';
import { Landing } from './components/Landing';
import { Dashboard } from './components/Dashboard';
import { ViewState } from './types';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>(ViewState.LANDING);

  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans selection:bg-cyan-900 selection:text-cyan-100">
      {view === ViewState.LANDING && (
        <Landing onStart={() => setView(ViewState.DASHBOARD)} />
      )}
      
      {(view === ViewState.DASHBOARD || view === ViewState.EXERCISE) && (
        <Dashboard onNavigate={setView} />
      )}
      
      {/* Ambient Background Overlay for texture */}
      <div className="fixed inset-0 pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay z-50"></div>
    </div>
  );
};

export default App;
