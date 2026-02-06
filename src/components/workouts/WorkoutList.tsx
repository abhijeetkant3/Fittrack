
import React from 'react';
import { Workout } from '@/types';
import { WorkoutCard } from './WorkoutCard';

type WorkoutListProps = {
  workouts: Workout[];
  emptyMessage?: string;
};

export const WorkoutList: React.FC<WorkoutListProps> = ({
  workouts,
  emptyMessage = "No workouts found."
}) => {
  if (workouts.length === 0) {
    return (
      <div className="flex items-center justify-center p-8 text-center border rounded-lg bg-background">
        <p className="text-muted-foreground">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {workouts.map(workout => (
        <WorkoutCard key={workout.id} workout={workout} />
      ))}
    </div>
  );
};
