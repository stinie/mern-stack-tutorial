import { useEffect, useState } from 'react';

// Components
import WorkoutDetails from '../components/WorkoutDetails';
import WorkoutForm from '../components/WorkoutForm';

const Home = () => {
  const [workouts, setWorkouts] = useState(null);

  useEffect(() => {
    // Fetch data or perform any side effects here
    const fetchWorkouts = async () => {
      // Vite forwards requests starting with '/api' to localhost:4000
      // while preserving the full path (see vite.config.js).
      const response = await fetch('/api/workouts');
      const json = await response.json();
      if (response.ok) {
        setWorkouts(json);
      }
    };
    fetchWorkouts();
  }, []); // Empty dependency array: run on mount, not on re-renders.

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
