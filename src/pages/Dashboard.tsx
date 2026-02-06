
import React from 'react';
import { Link } from 'react-router-dom';
import { useWorkout } from '@/contexts/WorkoutContext';
import { PageHeader } from '@/components/layout/PageHeader';
import { StatsCard } from '@/components/layout/StatsCard';
import { WorkoutList } from '@/components/workouts/WorkoutList';
import { Button } from '@/components/ui/button';
import { ProgressChart } from '@/components/charts/ProgressChart';
import { Activity, Calendar, Clock, Dumbbell } from 'lucide-react';

const Dashboard: React.FC = () => {
  const { 
    getRecentWorkouts, 
    getExerciseProgress, 
    getWorkoutStats 
  } = useWorkout();
  
  const recentWorkouts = getRecentWorkouts(3);
  const stats = getWorkoutStats();
  
  // Get progress data for a popular exercise (Bench Press)
  const benchPressProgress = getExerciseProgress('1');
  
  return (
    <div className="container mx-auto py-8 px-4">
      <PageHeader 
        title="Workout Dashboard" 
        description="Track your fitness journey and progress"
        action={
          <Button asChild>
            <Link to="/workouts/new">New Workout</Link>
          </Button>
        }
      />
      
      {/* Stats Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatsCard 
          title="Total Workouts" 
          value={stats.totalWorkouts} 
          icon={<Activity className="h-4 w-4" />}
        />
        <StatsCard 
          title="Workouts This Month" 
          value={stats.workoutsThisMonth}
          icon={<Calendar className="h-4 w-4" />}
        />
        <StatsCard 
          title="Avg. Duration" 
          value={`${stats.avgDuration} min`}
          icon={<Clock className="h-4 w-4" />}
        />
        <StatsCard 
          title="Total Exercises" 
          value={stats.totalExercises}
          icon={<Dumbbell className="h-4 w-4" />}
        />
      </div>
      
      {/* Progress Chart */}
      <div className="mb-8">
        <h2 className="text-xl font-bold mb-4">Progress Tracking</h2>
        <ProgressChart 
          data={benchPressProgress} 
          title="Bench Press Progress" 
        />
      </div>
      
      {/* Recent Workouts */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold">Recent Workouts</h2>
          <Button variant="outline" asChild>
            <Link to="/workouts">View All</Link>
          </Button>
        </div>
        <WorkoutList 
          workouts={recentWorkouts} 
          emptyMessage="No workouts recorded yet. Start by creating a new workout!"
        />
      </div>
    </div>
  );
};

export default Dashboard;
