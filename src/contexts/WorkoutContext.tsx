
import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { Workout, Exercise, WorkoutExercise } from '@/types';
import { workoutService } from '@/services/workoutService';
import { useToast } from '@/components/ui/use-toast';

type WorkoutContextType = {
  workouts: Workout[];
  exercises: Exercise[];
  loading: boolean;
  // Workout operations
  addWorkout: (workout: Omit<Workout, 'id'>) => void;
  updateWorkout: (workout: Workout) => void;
  deleteWorkout: (id: string) => void;
  getWorkoutById: (id: string) => Workout | undefined;
  // Statistics and queries
  getRecentWorkouts: (limit?: number) => Workout[];
  getWorkoutStats: () => {
    totalWorkouts: number;
    totalExercises: number;
    workoutsThisMonth: number;
    avgDuration: number;
  };
  getExerciseProgress: (exerciseId: string) => {
    date: string;
    value: number;
    exercise: string;
  }[];
};

const WorkoutContext = createContext<WorkoutContextType | undefined>(undefined);

export const WorkoutProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    // Load initial data
    const loadData = () => {
      try {
        const loadedWorkouts = workoutService.getAllWorkouts();
        const loadedExercises = workoutService.getAllExercises();
        setWorkouts(loadedWorkouts);
        setExercises(loadedExercises);
      } catch (error) {
        console.error('Failed to load workout data:', error);
        toast({
          title: "Error loading data",
          description: "There was a problem loading your workout data.",
          variant: "destructive"
        });
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [toast]);

  // Add a new workout
  const addWorkout = (workout: Omit<Workout, 'id'>) => {
    try {
      const newWorkout = workoutService.createWorkout(workout);
      setWorkouts(prev => [...prev, newWorkout]);
      toast({
        title: "Workout added",
        description: "Your workout has been saved successfully."
      });
    } catch (error) {
      console.error('Failed to add workout:', error);
      toast({
        title: "Error adding workout",
        description: "There was a problem saving your workout.",
        variant: "destructive"
      });
    }
  };

  // Update an existing workout
  const updateWorkout = (workout: Workout) => {
    try {
      const updatedWorkout = workoutService.updateWorkout(workout);
      setWorkouts(prev => 
        prev.map(w => w.id === updatedWorkout.id ? updatedWorkout : w)
      );
      toast({
        title: "Workout updated",
        description: "Your workout has been updated successfully."
      });
    } catch (error) {
      console.error('Failed to update workout:', error);
      toast({
        title: "Error updating workout",
        description: "There was a problem updating your workout.",
        variant: "destructive"
      });
    }
  };

  // Delete a workout
  const deleteWorkout = (id: string) => {
    try {
      workoutService.deleteWorkout(id);
      setWorkouts(prev => prev.filter(w => w.id !== id));
      toast({
        title: "Workout deleted",
        description: "Your workout has been deleted."
      });
    } catch (error) {
      console.error('Failed to delete workout:', error);
      toast({
        title: "Error deleting workout",
        description: "There was a problem deleting your workout.",
        variant: "destructive"
      });
    }
  };

  // Get a specific workout by ID
  const getWorkoutById = (id: string) => {
    return workouts.find(workout => workout.id === id);
  };

  // Get recent workouts
  const getRecentWorkouts = (limit = 5) => {
    return [...workouts]
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, limit);
  };

  // Get workout statistics
  const getWorkoutStats = () => {
    return workoutService.getWorkoutStats();
  };

  // Get exercise progress data
  const getExerciseProgress = (exerciseId: string) => {
    return workoutService.getExerciseProgress(exerciseId);
  };

  const value = {
    workouts,
    exercises,
    loading,
    addWorkout,
    updateWorkout,
    deleteWorkout,
    getWorkoutById,
    getRecentWorkouts,
    getWorkoutStats,
    getExerciseProgress
  };

  return (
    <WorkoutContext.Provider value={value}>
      {children}
    </WorkoutContext.Provider>
  );
};

export const useWorkout = () => {
  const context = useContext(WorkoutContext);
  if (context === undefined) {
    throw new Error('useWorkout must be used within a WorkoutProvider');
  }
  return context;
};
