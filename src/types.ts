
// Types for the workout tracker app

export type Exercise = {
  id: string;
  name: string;
  category: ExerciseCategory;
};

export type ExerciseCategory = 
  | 'strength' 
  | 'cardio' 
  | 'flexibility' 
  | 'balance' 
  | 'other';

export type Set = {
  id: string;
  reps: number;
  weight: number;
  duration?: number; // For timed exercises (in seconds)
  distance?: number; // For distance-based exercises (in meters)
};

export type WorkoutExercise = {
  id: string;
  exerciseId: string;
  exerciseName: string;
  category: ExerciseCategory;
  sets: Set[];
  notes?: string;
};

export type Workout = {
  id: string;
  date: string; // ISO format date string
  name: string;
  exercises: WorkoutExercise[];
  duration: number; // in minutes
  notes?: string;
  completed: boolean;
};

export type ProgressData = {
  date: string;
  value: number;
  exercise: string;
};

export type ChartTimeframe = '1W' | '1M' | '3M' | '6M' | '1Y' | 'All';
