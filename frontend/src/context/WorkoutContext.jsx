import { createContext, useReducer } from 'react';

// Create a context for workouts
const WorkoutContext = createContext();

// React calls this reducer whenever an action is dispatched through workoutDispatch.
// It receives the current workout state and the dispatched action,
// and returns the next state based on the action type.
// I use descriptive parameter names instead of 'state' and 'action'
// to make the data flow easier to follow.
const workoutsReducer = (currentWorkoutState, workoutAction) => {
  switch (workoutAction.type) {
    case 'SET_WORKOUTS':
      return { workouts: workoutAction.payload };
    case 'CREATE_WORKOUT':
      return {
        workouts: [workoutAction.payload, ...currentWorkoutState.workouts],
      };
    case 'DELETE_WORKOUT':
      return {
        workouts: currentWorkoutState.workouts.filter(
          (workout) => workout._id !== workoutAction.payload._id,
        ),
      };
    default:
      return currentWorkoutState;
  }
};

const WorkoutsContextProvider = ({ children }) => {
  // You can add state and functions here to manage workouts
  const [workoutState, workoutDispatch] = useReducer(workoutsReducer, {
    workouts: null,
  });

  return (
    <WorkoutContext.Provider value={{ ...workoutState, workoutDispatch }}>
      {children}
    </WorkoutContext.Provider>
  );
};

// I prefer grouping named exports at the end of the file
// rather than exporting each declaration individually.
// This gives me a clearer overview of what the file exports.
export { WorkoutContext, WorkoutsContextProvider, workoutsReducer };
