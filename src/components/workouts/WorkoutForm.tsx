
import React, { useState } from 'react';
import { format } from 'date-fns';
import { Exercise, Workout, WorkoutExercise } from '@/types';
import { useWorkout } from '@/contexts/WorkoutContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { ExerciseForm } from './ExerciseForm';
import { CalendarIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

type WorkoutFormProps = {
  initialWorkout?: Workout;
  onSubmit: (workout: Omit<Workout, 'id'> | Workout) => void;
};

export const WorkoutForm: React.FC<WorkoutFormProps> = ({
  initialWorkout,
  onSubmit
}) => {
  const { exercises } = useWorkout();
  const isEditing = !!initialWorkout;
  
  const [workout, setWorkout] = useState<Omit<Workout, 'id'> | Workout>(
    initialWorkout || {
      name: '',
      date: new Date().toISOString(),
      exercises: [],
      duration: 0,
      completed: false,
      notes: ''
    }
  );

  const [date, setDate] = useState<Date | undefined>(
    workout.date ? new Date(workout.date) : new Date()
  );

  // Update workout field
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setWorkout({
      ...workout,
      [name]: name === 'duration' ? parseInt(value) || 0 : value
    });
  };

  // Add a new exercise to the workout
  const addExercise = () => {
    const newExercise: WorkoutExercise = {
      id: Math.random().toString(36).substring(2, 11),
      exerciseId: '',
      exerciseName: '',
      category: 'strength',
      sets: [],
      notes: ''
    };
    
    setWorkout({
      ...workout,
      exercises: [...workout.exercises, newExercise]
    });
  };

  // Update an exercise in the workout
  const updateExercise = (updatedExercise: WorkoutExercise) => {
    setWorkout({
      ...workout,
      exercises: workout.exercises.map(exercise =>
        exercise.id === updatedExercise.id ? updatedExercise : exercise
      )
    });
  };

  // Remove an exercise from the workout
  const removeExercise = (exerciseId: string) => {
    setWorkout({
      ...workout,
      exercises: workout.exercises.filter(exercise => exercise.id !== exerciseId)
    });
  };

  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Ensure we have a valid date
    const submissionWorkout = {
      ...workout,
      date: date ? date.toISOString() : new Date().toISOString()
    };
    
    onSubmit(submissionWorkout);
  };
  
  const handleDateSelect = (selectedDate: Date | undefined) => {
    if (selectedDate) {
      setDate(selectedDate);
      setWorkout({
        ...workout,
        date: selectedDate.toISOString()
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Workout Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="name">Workout Name</Label>
          <Input
            id="name"
            name="name"
            value={workout.name}
            onChange={handleInputChange}
            required
            placeholder="e.g., Leg Day, Upper Body, etc."
          />
        </div>
        
        <div>
          <Label htmlFor="duration">Duration (minutes)</Label>
          <Input
            id="duration"
            name="duration"
            type="number"
            value={workout.duration}
            onChange={handleInputChange}
            min={0}
            required
          />
        </div>
      </div>
      
      {/* Workout Date */}
      <div>
        <Label htmlFor="date">Date</Label>
        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              className={cn(
                "w-full justify-start text-left font-normal",
                !date && "text-muted-foreground"
              )}
            >
              <CalendarIcon className="mr-2 h-4 w-4" />
              {date ? format(date, "PPP") : <span>Pick a date</span>}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0">
            <Calendar
              mode="single"
              selected={date}
              onSelect={handleDateSelect}
              initialFocus
            />
          </PopoverContent>
        </Popover>
      </div>
      
      {/* Notes */}
      <div>
        <Label htmlFor="notes">Notes</Label>
        <Textarea
          id="notes"
          name="notes"
          value={workout.notes || ''}
          onChange={handleInputChange}
          placeholder="Optional notes about this workout"
          rows={3}
        />
      </div>
      
      {/* Exercises */}
      <div>
        <Label className="text-lg font-semibold">Exercises</Label>
        {workout.exercises.length === 0 ? (
          <div className="mt-2 p-4 border rounded-md text-center text-muted-foreground">
            No exercises added yet. Click the button below to add an exercise.
          </div>
        ) : (
          <div className="mt-2 space-y-4">
            {workout.exercises.map((exercise) => (
              <ExerciseForm
                key={exercise.id}
                exercise={exercise}
                exercises={exercises}
                onChange={updateExercise}
                onDelete={() => removeExercise(exercise.id)}
              />
            ))}
          </div>
        )}
        <Button
          type="button"
          onClick={addExercise}
          variant="outline"
          className="mt-2"
        >
          Add Exercise
        </Button>
      </div>
      
      {/* Submit Button */}
      <div className="flex justify-end space-x-2">
        <Button type="submit" size="lg">
          {isEditing ? 'Update Workout' : 'Save Workout'}
        </Button>
      </div>
    </form>
  );
};
