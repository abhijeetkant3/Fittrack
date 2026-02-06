
import { Exercise, Workout, WorkoutExercise, Set, ProgressData } from '@/types';

// Mock data for exercises
const exercisesData: Exercise[] = [
  { id: '1', name: 'Bench Press', category: 'strength' },
  { id: '2', name: 'Squats', category: 'strength' },
  { id: '3', name: 'Deadlift', category: 'strength' },
  { id: '4', name: 'Pull-ups', category: 'strength' },
  { id: '5', name: 'Running', category: 'cardio' },
  { id: '6', name: 'Cycling', category: 'cardio' },
  { id: '7', name: 'Yoga', category: 'flexibility' },
  { id: '8', name: 'Plank', category: 'balance' },
];

// Function to get initial workouts from localStorage or use default data
const getInitialWorkouts = (): Workout[] => {
  const storedWorkouts = localStorage.getItem('workouts');
  if (storedWorkouts) {
    return JSON.parse(storedWorkouts);
  }

  // Default workouts data if nothing in localStorage
  return [
    {
      id: '1',
      date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
      name: 'Chest and Triceps',
      exercises: [
        {
          id: '1',
          exerciseId: '1',
          exerciseName: 'Bench Press',
          category: 'strength',
          sets: [
            { id: '1', reps: 10, weight: 135 },
            { id: '2', reps: 8, weight: 155 },
            { id: '3', reps: 6, weight: 175 },
          ],
        }
      ],
      duration: 45,
      completed: true,
    },
    {
      id: '2',
      date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
      name: 'Leg Day',
      exercises: [
        {
          id: '1',
          exerciseId: '2',
          exerciseName: 'Squats',
          category: 'strength',
          sets: [
            { id: '1', reps: 12, weight: 185 },
            { id: '2', reps: 10, weight: 205 },
            { id: '3', reps: 8, weight: 225 },
          ],
        }
      ],
      duration: 60,
      completed: true,
    },
    {
      id: '3',
      date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      name: 'Back and Biceps',
      exercises: [
        {
          id: '1',
          exerciseId: '3',
          exerciseName: 'Deadlift',
          category: 'strength',
          sets: [
            { id: '1', reps: 8, weight: 225 },
            { id: '2', reps: 6, weight: 275 },
            { id: '3', reps: 4, weight: 315 },
          ],
        }
      ],
      duration: 55,
      completed: true,
    },
  ];
};

// Workout Service API
export const workoutService = {
  // Get all available exercises
  getAllExercises: (): Exercise[] => {
    return exercisesData;
  },

  // Get all workouts
  getAllWorkouts: (): Workout[] => {
    return getInitialWorkouts();
  },

  // Get a specific workout by ID
  getWorkoutById: (id: string): Workout | undefined => {
    const workouts = getInitialWorkouts();
    return workouts.find(workout => workout.id === id);
  },

  // Get recent workouts
  getRecentWorkouts: (limit: number = 5): Workout[] => {
    const workouts = getInitialWorkouts();
    return workouts
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, limit);
  },

  // Create a new workout
  createWorkout: (workout: Omit<Workout, 'id'>): Workout => {
    const workouts = getInitialWorkouts();
    const newWorkout: Workout = {
      ...workout,
      id: Math.random().toString(36).substring(2, 11),
    };
    
    const updatedWorkouts = [...workouts, newWorkout];
    localStorage.setItem('workouts', JSON.stringify(updatedWorkouts));
    
    return newWorkout;
  },

  // Update an existing workout
  updateWorkout: (updatedWorkout: Workout): Workout => {
    const workouts = getInitialWorkouts();
    const updatedWorkouts = workouts.map(workout => 
      workout.id === updatedWorkout.id ? updatedWorkout : workout
    );
    
    localStorage.setItem('workouts', JSON.stringify(updatedWorkouts));
    return updatedWorkout;
  },

  // Delete a workout
  deleteWorkout: (id: string): boolean => {
    const workouts = getInitialWorkouts();
    const updatedWorkouts = workouts.filter(workout => workout.id !== id);
    
    localStorage.setItem('workouts', JSON.stringify(updatedWorkouts));
    return true;
  },

  // Get progress data for a specific exercise
  getExerciseProgress: (exerciseId: string): ProgressData[] => {
    const workouts = getInitialWorkouts();
    const progressData: ProgressData[] = [];
    
    workouts.forEach(workout => {
      workout.exercises.forEach(exercise => {
        if (exercise.exerciseId === exerciseId) {
          // Get the highest weight used for this exercise
          const maxWeight = exercise.sets.reduce((max, set) => 
            set.weight > max ? set.weight : max, 0);
          
          if (maxWeight > 0) {
            progressData.push({
              date: workout.date,
              value: maxWeight,
              exercise: exercise.exerciseName
            });
          }
        }
      });
    });
    
    // Sort by date
    return progressData.sort((a, b) => 
      new Date(a.date).getTime() - new Date(b.date).getTime()
    );
  },

  // Get workout stats
  getWorkoutStats: () => {
    const workouts = getInitialWorkouts();
    
    const totalWorkouts = workouts.length;
    const totalExercises = workouts.reduce((total, workout) => 
      total + workout.exercises.length, 0);
    
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();
    
    const workoutsThisMonth = workouts.filter(workout => {
      const workoutDate = new Date(workout.date);
      return workoutDate.getMonth() === currentMonth && 
             workoutDate.getFullYear() === currentYear;
    }).length;
    
    // Calculate average workout duration
    const totalDuration = workouts.reduce((total, workout) => total + workout.duration, 0);
    const avgDuration = totalWorkouts > 0 ? Math.round(totalDuration / totalWorkouts) : 0;
    
    return {
      totalWorkouts,
      totalExercises,
      workoutsThisMonth,
      avgDuration,
    };
  }
};
