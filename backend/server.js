require('dotenv').config();
const express = require('express');
const app = express();
const port = process.env.PORT || 4000;

// Middleware to parse JSON requests
app.use(express.json());

app.use((req, res, next) => {
  console.log(`${req.method} ${req.url} ${req.path}`);
  next();
});

// Routes
app.get('/', (req, res) => {
  // res.send('Hello, World!');
  res.json({ message: 'Hello, World!' });
});

// Start the server
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});