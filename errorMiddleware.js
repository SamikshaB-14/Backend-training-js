const express = require('express');
const app = express();

// Normal middleware (this will trigger an error)
app.use((req, res, next) => {
  console.log('Normal Middleware: Trying to simulate an error');
  next(new Error('Something went wrong!')); // Passing an error to the next middleware
});

// Error handling middleware (this will handle the error)
app.use((err, req, res, next) => {
  console.error(err); // Log the error to the console
  res.status(500).json({ error: err.message }); // Send a JSON response with the error message
});

// A basic route that doesn’t actually trigger an error
app.get('/', (req, res) => {
  res.send('Hello, World!');
});

app.listen(3000, () => console.log('Server running on http://localhost:3000'));

// GET : http://localhost:3000/error