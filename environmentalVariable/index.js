// Load environment variables from .env
// Integrating the dotenv package in a JavaScript (Node.js) project allows us to manage environment variables 
// in a .env file.
require('dotenv').config();

const express = require('express');
const app = express();

// Access environment variables
const PORT = process.env.PORT || 5000;
const DB_HOST = process.env.DB_HOST;
const DB_USER = process.env.DB_USER;
const DB_PASS = process.env.DB_PASS;

// Test route
app.get('/', (req, res) => {
  res.send(`
    <h1>Environment Variables:</h1>
    <ul>
      <li>DB_HOST: ${DB_HOST}</li>
      <li>DB_USER: ${DB_USER}</li>
      <li>DB_PASS: ${DB_PASS}</li>
    </ul>
  `);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
