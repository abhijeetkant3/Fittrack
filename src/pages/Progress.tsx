
import React, { useState } from 'react';
import { PageHeader } from '@/components/layout/PageHeader';
import { ProgressChart } from '@/components/charts/ProgressChart';
import { useWorkout } from '@/contexts/WorkoutContext';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const ProgressPage: React.FC = () => {
  const { exercises, getExerciseProgress } = useWorkout();
  const [selectedExerciseId, setSelectedExerciseId] = useState<string>(
    exercises.length > 0 ? exercises[0].id : ''
  );
  
  const progressData = selectedExerciseId 
    ? getExerciseProgress(selectedExerciseId)
    : [];
  
  const selectedExercise = exercises.find(ex => ex.id === selectedExerciseId);
  
  return (
    <div className="container mx-auto py-8 px-4">
      <PageHeader
        title="Progress Tracking"
        description="Visualize your strength and fitness improvements over time"
      />
      
      <div className="mb-6 max-w-xs">
        <label className="block text-sm font-medium mb-2">Select Exercise</label>
        <Select
          value={selectedExerciseId}
          onValueChange={setSelectedExerciseId}
          disabled={exercises.length === 0}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select an exercise" />
          </SelectTrigger>
          <SelectContent>
            {exercises.map(exercise => (
              <SelectItem key={exercise.id} value={exercise.id}>
                {exercise.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      
      {selectedExercise ? (
        <div className="mt-8">
          <ProgressChart
            data={progressData}
            title={`${selectedExercise.name} Progress`}
          />
          
          {progressData.length === 0 && (
            <div className="mt-4 text-center p-8">
              <p className="text-muted-foreground">No progress data available for this exercise yet.</p>
              <p className="text-sm mt-2">Complete workouts with this exercise to track progress.</p>
            </div>
          )}
        </div>
      ) : (
        <div className="text-center p-8">
          <p className="text-muted-foreground">No exercises available for tracking.</p>
        </div>
      )}
    </div>
  );
};

export default ProgressPage;
