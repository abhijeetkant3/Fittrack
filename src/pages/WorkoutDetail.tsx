
import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { format } from 'date-fns';
import { useWorkout } from '@/contexts/WorkoutContext';
import { PageHeader } from '@/components/layout/PageHeader';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar, Clock, ArrowLeft } from 'lucide-react';
import { 
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

const WorkoutDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getWorkoutById, deleteWorkout } = useWorkout();
  
  const workout = getWorkoutById(id || '');
  
  if (!workout) {
    return (
      <div className="container mx-auto py-8 px-4">
        <div className="flex flex-col items-center justify-center h-64">
          <h2 className="text-xl font-bold mb-2">Workout not found</h2>
          <p className="text-muted-foreground mb-4">The workout you're looking for doesn't exist or has been deleted.</p>
          <Button asChild>
            <Link to="/workouts">Back to Workouts</Link>
          </Button>
        </div>
      </div>
    );
  }
  
  const formattedDate = format(new Date(workout.date), 'PPP');
  
  const handleDelete = () => {
    deleteWorkout(workout.id);
    navigate('/workouts');
  };
  
  return (
    <div className="container mx-auto py-8 px-4">
      <div className="mb-6">
        <Button variant="outline" size="sm" asChild className="mb-4">
          <Link to="/workouts">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Workouts
          </Link>
        </Button>
      </div>
      
      <PageHeader
        title={workout.name}
        description={
          <div className="flex items-center gap-4 mt-1">
            <span className="flex items-center gap-1">
              <Calendar size={16} />
              {formattedDate}
            </span>
            <span className="flex items-center gap-1">
              <Clock size={16} />
              {workout.duration} minutes
            </span>
          </div>
        }
        action={
          <div className="flex gap-2">
            <Button variant="outline" asChild>
              <Link to={`/workouts/edit/${workout.id}`}>Edit Workout</Link>
            </Button>
            
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="destructive">Delete</Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This action cannot be undone. This will permanently delete this
                    workout and remove it from your history.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction onClick={handleDelete}>
                    Delete
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        }
      />
      
      {/* Workout Notes (if any) */}
      {workout.notes && (
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Notes</CardTitle>
          </CardHeader>
          <CardContent>
            <p>{workout.notes}</p>
          </CardContent>
        </Card>
      )}
      
      {/* Exercises */}
      <h2 className="text-xl font-bold mb-4">Exercises</h2>
      {workout.exercises.length === 0 ? (
        <Card>
          <CardContent className="py-4 text-center">
            <p className="text-muted-foreground">No exercises recorded for this workout.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {workout.exercises.map((exercise) => (
            <Card key={exercise.id}>
              <CardHeader>
                <CardTitle>{exercise.exerciseName}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="text-left border-b">
                        <th className="pb-2 pr-4 font-medium">Set</th>
                        <th className="pb-2 pr-4 font-medium">Weight (lbs)</th>
                        <th className="pb-2 font-medium">Reps</th>
                      </tr>
                    </thead>
                    <tbody>
                      {exercise.sets.map((set, index) => (
                        <tr key={set.id}>
                          <td className="py-2 pr-4">{index + 1}</td>
                          <td className="py-2 pr-4">{set.weight}</td>
                          <td className="py-2">{set.reps}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default WorkoutDetailPage;
