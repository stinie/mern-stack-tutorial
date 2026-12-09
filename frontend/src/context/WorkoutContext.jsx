import { createContext, useReducer } from 'react';

// Create a context for workouts
const WorkoutContext = createContext();

const workoutsReducer = (state, action) => {
  switch (action.type) {
    case 'SET_WORKOUTS':
      return { workouts: action.payload };
    case 'CREATE_WORKOUT':
      return { workouts: [action.payload, ...state.workouts] };
    case 'DELETE_WORKOUT':
      return {
        workouts: state.workouts.filter(
          (workout) => workout._id !== action.payload._id,
        ),
      };
    default:
      return state;
  }
};

const WorkoutsContextProvider = ({ children }) => {
  // You can add state and functions here to manage workouts
  const [state, dispatch] = useReducer(workoutsReducer, {
    workouts: null,
  });

  return (
    <WorkoutContext.Provider value={{ ...state, dispatch }}>
      {children}
    </WorkoutContext.Provider>
  );
};

// I prefer grouping named exports at the end of the file
// rather than exporting each declaration individually.
// This gives me a clearer overview of what the file exports.
export { WorkoutContext, WorkoutsContextProvider, workoutsReducer };
