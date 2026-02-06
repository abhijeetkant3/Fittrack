
import React from 'react';
import { Dumbbell, Calendar, Clock, Trophy } from 'lucide-react';
import { StatsCard } from '../layout/StatsCard';
import { Workout } from '@/types';

type StatsGridProps = {
  workouts: Workout[];
};

export const StatsGrid: React.FC<StatsGridProps> = ({ workouts }) => {
  // Calculate statistics
  const totalWorkouts = workouts.length;
  
  // Calculate total duration
  const totalDuration = workouts.reduce((sum, workout) => sum + workout.duration, 0);
  
  // Calculate average duration per workout
  const avgDuration = totalWorkouts > 0 
    ? Math.round(totalDuration / totalWorkouts) 
    : 0;
  
  // Calculate total exercises
  const totalExercises = workouts.reduce((sum, workout) => 
    sum + workout.exercises.length, 0);
  
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatsCard 
        title="Total Workouts" 
        value={totalWorkouts}
        icon={<Calendar />}
        className="border-l-4 border-fitness-blue"
      />
      <StatsCard 
        title="Total Minutes" 
        value={totalDuration}
        description="Workout time"
        icon={<Clock />}
        className="border-l-4 border-fitness-orange"
      />
      <StatsCard 
        title="Avg. Duration" 
        value={`${avgDuration} min`}
        description="Per workout"
        icon={<Clock />}
        className="border-l-4 border-fitness-green"
      />
      <StatsCard 
        title="Total Exercises" 
        value={totalExercises}
        description="Across all workouts"
        icon={<Dumbbell />}
        className="border-l-4 border-fitness-red"
      />
    </div>
  );
};
