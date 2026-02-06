
import React from 'react';
import { Link } from 'react-router-dom';
import { useWorkout } from '@/contexts/WorkoutContext';
import { PageHeader } from '@/components/layout/PageHeader';
import { WorkoutList as WorkoutListComponent } from '@/components/workouts/WorkoutList';
import { Button } from '@/components/ui/button';

const WorkoutsPage: React.FC = () => {
  const { workouts, loading } = useWorkout();
  
  // Sort workouts by date (newest first)
  const sortedWorkouts = [...workouts].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
  
  return (
    <div className="container mx-auto py-8 px-4">
      <PageHeader
        title="Workout History"
        description="View and manage your workout sessions"
        action={
          <Button asChild>
            <Link to="/workouts/new">New Workout</Link>
          </Button>
        }
      />
      
      {loading ? (
        <div className="flex items-center justify-center h-64">
          <p className="text-muted-foreground">Loading workouts...</p>
        </div>
      ) : (
        <WorkoutListComponent 
          workouts={sortedWorkouts} 
          emptyMessage="No workouts recorded yet. Start by creating a new workout!"
        />
      )}
    </div>
  );
};

export default WorkoutsPage;
