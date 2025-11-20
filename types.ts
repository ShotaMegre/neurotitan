export enum ViewState {
  LANDING = 'LANDING',
  DASHBOARD = 'DASHBOARD',
  EXERCISE = 'EXERCISE'
}

export enum ExerciseType {
  CHRONOS_READER = 'Chronos Reader',
  SCHULTE_GRID = 'Schulte Grid',
  FRACTAL_STATE = 'The Fractal State',
  INTERFERENCE_BREAKER = 'Interference Breaker',
  NEURAL_REWIRE = 'Neural Rewire',
  PHANTOM_TYPER = 'Phantom Typer',
  HEMISPHERIC_SYNC = 'Hemispheric Sync',
  THE_ARCHITECT = 'The Architect'
}

export interface ExerciseConfig {
  id: ExerciseType;
  title: string;
  description: string;
  duration: string;
  icon: string; // Lucide icon name
  color: string;
}

export interface UserStats {
  streak: number;
  neuroScore: number;
  completedToday: ExerciseType[];
  history: { date: string; score: number }[];
}

export interface ArchitectResponse {
  strategyCard: string;
}
