
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useWorkout } from '@/contexts/WorkoutContext';
import { PageHeader } from '@/components/layout/PageHeader';
import { WorkoutForm } from '@/components/workouts/WorkoutForm';
import { Workout } from '@/types';

const CreateWorkoutPage: React.FC = () => {
  const navigate = useNavigate();
  const { addWorkout } = useWorkout();
  
  const handleSubmit = (workout: Omit<Workout, 'id'>) => {
    addWorkout(workout);
    navigate('/workouts');
  };
  
  return (
    <div className="container mx-auto py-8 px-4">
      <PageHeader
        title="Create New Workout"
        description="Log your workout session"
      />
      
      <div className="mt-6">
        <WorkoutForm onSubmit={handleSubmit} />
      </div>
    </div>
  );
};

export default CreateWorkoutPage;
