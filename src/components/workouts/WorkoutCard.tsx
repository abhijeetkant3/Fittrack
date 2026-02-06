
import React from 'react';
import { format } from 'date-fns';
import { Link } from 'react-router-dom';
import { Workout } from '@/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Calendar, Clock } from 'lucide-react';

type WorkoutCardProps = {
  workout: Workout;
  onView?: (id: string) => void;
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
};

export const WorkoutCard: React.FC<WorkoutCardProps> = ({
  workout,
  onView,
  onEdit,
  onDelete
}) => {
  const formattedDate = format(new Date(workout.date), 'PPP');
  
  return (
    <Card className="h-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>{workout.name}</CardTitle>
        </div>
        <CardDescription className="flex items-center gap-2">
          <Calendar size={14} />
          {formattedDate}
          <Clock size={14} className="ml-2" />
          {workout.duration} min
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div>
          <p className="font-medium">Exercises:</p>
          <ul className="mt-1 list-disc list-inside">
            {workout.exercises.map((exercise) => (
              <li key={exercise.id} className="text-sm text-muted-foreground">
                {exercise.exerciseName} ({exercise.sets.length} sets)
              </li>
            ))}
          </ul>
        </div>
      </CardContent>
      <CardFooter className="flex gap-2 justify-end">
        <Button variant="outline" size="sm" asChild>
          <Link to={`/workouts/${workout.id}`}>View</Link>
        </Button>
        <Button variant="outline" size="sm" asChild>
          <Link to={`/workouts/edit/${workout.id}`}>Edit</Link>
        </Button>
      </CardFooter>
    </Card>
  );
};
