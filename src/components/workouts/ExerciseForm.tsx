
import React from 'react';
import { WorkoutExercise, Exercise, ExerciseCategory, Set } from '@/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';

type ExerciseFormProps = {
  exercise: WorkoutExercise;
  exercises: Exercise[];
  onChange: (exercise: WorkoutExercise) => void;
  onDelete: () => void;
};

export const ExerciseForm: React.FC<ExerciseFormProps> = ({
  exercise,
  exercises,
  onChange,
  onDelete
}) => {
  // Handle exercise selection
  const handleExerciseSelect = (exerciseId: string) => {
    const selectedExercise = exercises.find(ex => ex.id === exerciseId);
    if (selectedExercise) {
      onChange({
        ...exercise,
        exerciseId,
        exerciseName: selectedExercise.name,
        category: selectedExercise.category
      });
    }
  };

  // Handle set update
  const updateSet = (setIndex: number, field: keyof Set, value: number) => {
    const updatedSets = [...exercise.sets];
    updatedSets[setIndex] = {
      ...updatedSets[setIndex],
      [field]: value
    };
    onChange({ ...exercise, sets: updatedSets });
  };

  // Add new set
  const addSet = () => {
    const newSet: Set = {
      id: Math.random().toString(36).substring(2, 11),
      reps: 0,
      weight: 0
    };
    onChange({
      ...exercise,
      sets: [...exercise.sets, newSet]
    });
  };

  // Remove set
  const removeSet = (setIndex: number) => {
    const updatedSets = exercise.sets.filter((_, index) => index !== setIndex);
    onChange({
      ...exercise,
      sets: updatedSets
    });
  };

  return (
    <Card className="mb-4">
      <CardHeader>
        <CardTitle>Exercise</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {/* Exercise Selection */}
          <div>
            <Label htmlFor={`exercise-select-${exercise.id}`}>Select Exercise</Label>
            <Select
              value={exercise.exerciseId}
              onValueChange={handleExerciseSelect}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select an exercise" />
              </SelectTrigger>
              <SelectContent>
                {exercises.map(ex => (
                  <SelectItem key={ex.id} value={ex.id}>
                    {ex.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Sets */}
          <div>
            <Label>Sets</Label>
            {exercise.sets.length === 0 ? (
              <p className="text-sm text-muted-foreground mt-2">No sets added yet</p>
            ) : (
              <div className="mt-2 space-y-2">
                <div className="grid grid-cols-12 gap-2 text-sm font-medium">
                  <div className="col-span-1">#</div>
                  <div className="col-span-4">Weight (lbs)</div>
                  <div className="col-span-4">Reps</div>
                  <div className="col-span-3"></div>
                </div>
                {exercise.sets.map((set, index) => (
                  <div key={set.id} className="grid grid-cols-12 gap-2 items-center">
                    <div className="col-span-1">{index + 1}</div>
                    <div className="col-span-4">
                      <Input
                        type="number"
                        value={set.weight}
                        onChange={(e) => updateSet(index, 'weight', parseInt(e.target.value) || 0)}
                        min={0}
                      />
                    </div>
                    <div className="col-span-4">
                      <Input
                        type="number"
                        value={set.reps}
                        onChange={(e) => updateSet(index, 'reps', parseInt(e.target.value) || 0)}
                        min={0}
                      />
                    </div>
                    <div className="col-span-3">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => removeSet(index)}
                        className="w-full"
                      >
                        Remove
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
            <Button
              variant="outline"
              size="sm"
              onClick={addSet}
              className="mt-2"
            >
              Add Set
            </Button>
          </div>
        </div>
      </CardContent>
      <CardFooter className="flex justify-between">
        <Button
          variant="destructive"
          onClick={onDelete}
        >
          Remove Exercise
        </Button>
      </CardFooter>
    </Card>
  );
};
