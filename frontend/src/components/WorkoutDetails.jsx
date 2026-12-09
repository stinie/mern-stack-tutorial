// The tutorial uses a named export for the custom hook.
// I use a default export in useWorkoutsContext.jsx,
// so this import does not require curly braces.
import useWorkoutsContext from '../hooks/useWorkoutsContext';

// date-fns is a library for manipulating and formatting dates in JavaScript.
import formatDistanceToNow from 'date-fns/formatDistanceToNow';

const WorkoutDetails = ({ workout }) => {
  const { workoutDispatch } = useWorkoutsContext();

  const handleDelete = async () => {
    const response = await fetch('/api/workouts/' + workout._id, {
      method: 'DELETE',
    });
    const json = await response.json();

    if (response.ok) {
      console.log('Workout deleted:', json);
      // Update the shared workout state by dispatching a DELETE_WORKOUT action
      // Unlike the tutorial, my DELETE API returns a success message
      // rather than the deleted workout document.
      // Therefore, I pass the workout ID directly in the action payload.
      workoutDispatch({
        type: 'DELETE_WORKOUT',
        payload: { _id: workout._id },
      });
    } else {
      console.error('Failed to delete workout:', json.error);
    }
  };

  return (
    <div className="workout-details">
      <h4>{workout.title}</h4>
      <p>
        <strong>Load (kg): </strong>
        {workout.load}
      </p>
      <p>
        <strong>Reps: </strong>
        {workout.reps}
      </p>
      <p>{formatDistanceToNow(new Date(workout.createdAt), { addSuffix: true })}</p>
      <span className="material-symbols-outlined" onClick={handleDelete}>
        delete
      </span>
    </div>
  );
};

export default WorkoutDetails;
