const Workout = require('../models/WorkoutModel');
const mongoose = require('mongoose');

// Get all workouts
const getWorkouts = async (req, res) => {
  try {
    const workouts = await Workout.find({}).sort({ createdAt: -1 });
    res.status(200).json(workouts);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Get a specific workout by ID
const getWorkout = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(404).json({ error: 'Invalid workout ID' });
  }

  try {
    const workout = await Workout.findById(id);
    if (!workout) {
      return res.status(404).json({ error: 'Workout not found' });
    }
    res.status(200).json(workout);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Create a new workout
const createWorkout = async (req, res) => {
  const { title, load, reps } = req.body;

  // Collect the names of all missing required fields.
  // If any fields are missing, return a 400 response with a user-friendly
  // error message and the list of fields to highlight in the frontend.
  //
  // Note for future improvement:
  // !load also evaluates to true when load is the number 0.
  // Since some workouts do not require weights, 0 could be a valid value.
  // For now, I am following the tutorial's validation approach.
  let emptyFields = [];
  if (!title) emptyFields.push('title');
  if (!load) emptyFields.push('load');
  if (!reps) emptyFields.push('reps');

  if (emptyFields.length > 0) {
    return res.status(400).json({ error: 'Please fill in all fields', emptyFields });
  }

  try {
    const workout = await Workout.create({ title, load, reps });
    // We could also use 201 (Created) here to indicate
    // that a new workout document was successfully created.
    res.status(200).json(workout);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Delete a workout by ID
const deleteWorkout = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(404).json({ error: 'Invalid workout ID' });
  }

  try {
    // We could also use findByIdAndDelete(id),
    // but I chose to follow the tutorial's approach.
    const workout = await Workout.findOneAndDelete({ _id: id });
    if (!workout) {
      return res.status(404).json({ error: 'Workout not found' });
    }
    // Unlike the tutorial in Lesson 07, which returns the entire deleted
    // workout document using res.status(200).json(workout),
    // my implementation returns only a success message.
    //
    // During Lesson 12, I discovered that this difference affects the
    // DELETE_WORKOUT action payload in the frontend because the reducer
    // needs the _id of the deleted workout.
    //
    // I chose to keep this backend response unchanged and instead pass
    // the workout ID directly from the workout prop in WorkoutDetails.jsx.
    res.status(200).json({ message: 'Workout deleted successfully' });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Update a workout by ID
const updateWorkout = async (req, res) => {
  const { id } = req.params;
  const updatedWorkout = req.body;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(404).json({ error: 'Invalid workout ID' });
  }

  try {
    // We could also use findByIdAndUpdate(),
    // but I chose to follow the tutorial's approach.
    // Return the updated document instead of the original document.
    const workout = await Workout.findOneAndUpdate({ _id: id }, updatedWorkout, { returnDocument: "after" });
    if (!workout) {
      return res.status(404).json({ error: 'Workout not found' });
    }
    res.status(200).json(workout);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

module.exports = {
  getWorkouts,
  getWorkout,
  createWorkout,
  deleteWorkout,
  updateWorkout,
};