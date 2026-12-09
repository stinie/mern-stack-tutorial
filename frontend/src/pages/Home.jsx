import { useEffect } from 'react';
// The tutorial uses a named export for the custom hook.
// I use a default export in useWorkoutsContext.jsx,
// so this import does not require curly braces.
import useWorkoutsContext from '../hooks/useWorkoutsContext';

// Components
import WorkoutDetails from '../components/WorkoutDetails';
import WorkoutForm from '../components/WorkoutForm';

const Home = () => {
  const { workouts, workoutDispatch } = useWorkoutsContext(); // Custom hook to access the workouts context.

  useEffect(() => {
    // Fetch data or perform any side effects here
    const fetchWorkouts = async () => {
      // Vite forwards requests starting with '/api' to localhost:4000
      // while preserving the full path (see vite.config.js).
      const response = await fetch('/api/workouts');
      const json = await response.json();
      if (response.ok) {
        workoutDispatch({ type: 'SET_WORKOUTS', payload: json });
      }
    };
    fetchWorkouts();
  }, [workoutDispatch]);
  // Include workoutDispatch because it is used inside useEffect.
  // React guarantees that the dispatch function from useReducer has
  // a stable identity, so ordinary re-renders will not trigger a refetch.
  // StrictMode runs an extra effect setup/cleanup cycle in development.

  return (
    <div className="home">
      <div className="workouts">
        {/* Short-circuit evaluation: Only iterate over workouts once the data has been loaded. */}
        {workouts &&
          workouts.map((workout) => (
            <WorkoutDetails key={workout._id} workout={workout} />
          ))}
      </div>
      <WorkoutForm />
    </div>
  );
};

export default Home;
