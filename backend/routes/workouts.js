const express = require('express');
const router = express.Router();


// GET all workouts
router.get('/', (req, res) => {
  res.json({ message: 'GET all workouts' });
});

// GET a specific workout by ID
router.get('/:id', (req, res) => {
  const workoutId = req.params.id;
  res.json({ message: `GET workout with ID: ${workoutId}` });
});

// POST a new workout
router.post('/', (req, res) => {
  const newWorkout = req.body;
  res.json({ message: 'POST a new workout', workout: newWorkout });
});

// Delete a workout by ID
router.delete('/:id', (req, res) => {
  const workoutId = req.params.id;
  res.json({ message: `DELETE workout with ID: ${workoutId}` });
});

// PATCH (update) a workout by ID
router.patch ('/:id', (req, res) => {
  const workoutId = req.params.id;
  const updatedWorkout = req.body;
  res.json({ message: `PATCH (update) workout with ID: ${workoutId}`, workout: updatedWorkout });
});

module.exports = router;