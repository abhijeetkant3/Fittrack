
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useWorkout } from '@/contexts/WorkoutContext';
import { PageHeader } from '@/components/layout/PageHeader';
import { WorkoutForm } from '@/components/workouts/WorkoutForm';
import { Workout } from '@/types';

const EditWorkoutPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getWorkoutById, updateWorkout } = useWorkout();
  
  const workout = getWorkoutById(id || '');
  
  const handleSubmit = (updatedWorkout: Workout) => {
    updateWorkout(updatedWorkout);
    navigate(`/workouts/${updatedWorkout.id}`);
  };
  
  if (!workout) {
    return (
      <div className="container mx-auto py-8 px-4">
        <div className="flex flex-col items-center justify-center h-64">
          <h2 className="text-xl font-bold mb-2">Workout not found</h2>
          <p className="text-muted-foreground">The workout you're trying to edit doesn't exist or has been deleted.</p>
        </div>
      </div>
    );
  }
  
  return (
    <div className="container mx-auto py-8 px-4">
      <PageHeader
        title="Edit Workout"
        description="Update your workout details"
      />
      
      <div className="mt-6">
        <WorkoutForm initialWorkout={workout} onSubmit={handleSubmit} />
      </div>
    </div>
  );
};

export default EditWorkoutPage;
