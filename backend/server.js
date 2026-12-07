require('dotenv').config();
const express = require('express');
const app = express();
const port = process.env.PORT || 4000;
const workoutsRoutes = require('./routes/workouts');

// Middleware to parse JSON requests
app.use(express.json());

// Middleware to log requests
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url} ${req.path}`);
  next();
});

// Routes
app.use('/api/workouts', workoutsRoutes);

// Start the server
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});