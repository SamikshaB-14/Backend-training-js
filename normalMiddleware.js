const express = require('express');
const app = express();

// This is a simple logging middleware
app.use((req, res, next) => {
  console.log(`Request made to: ${req.url}`);
  next(); // Pass control to the next middleware or route handler
});

// A basic route that uses the middleware
app.get('/', (req, res) => {
  res.send('Hello, World!');
});

app.listen(3000, () => console.log('Server running on http://localhost:3000'));

// GET : http://localhost:3000/