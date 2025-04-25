// We need express to create our server
const express = require('express');
const app = express();

// This allows our server to handle JSON data in the request body
app.use(express.json());

// A fake "user database" to authenticate with
const USERS = [{ id: 1, username: 'john', password: 'pass' }];
// A place to store tokens (just in memory for simplicity)
const TOKENS = {};

// Login route (simulates generating a token)
app.post('/login', (req, res) => {
  const { username, password } = req.body;

  // Look for the user in our fake "database"
  const user = USERS.find(u => u.username === username && u.password === password);

  // If the user doesn't exist or credentials are wrong, return error
  if (!user) return res.status(401).json({ error: 'Invalid credentials' });

  // Create a token (just a string for simplicity)
  const token = `token-${user.id}`;
  TOKENS[token] = user; // Save the token to check later

  // Send the token back to the user
  res.json({ token });
});

// Protected route: /profile
app.get('/profile', (req, res) => {
  const auth = req.headers.authorization;

  // If there's no authorization header or it doesn't start with 'Bearer', send error
  if (!auth || !auth.startsWith('Bearer ')) return res.sendStatus(401);

  // Get the token (part after 'Bearer')
  const token = auth.split(' ')[1];

  // Look for the user with this token
  const user = TOKENS[token];

  // If the token is invalid or missing, deny access
  if (!user) return res.sendStatus(403);

  // If token is valid, return the user's profile info
  res.json({ message: `Hello ${user.username}` });
});

// Start the server on port 3002
app.listen(3002, () => console.log('Running on http://localhost:3002'));

/*
USING POSTMAN:

1. LOGIN TO GET A TOKEN
- Method: POST - http://localhost:3002/login
{
  "username": "john",
  "password": "pass"
}

2. USE THE TOKEN TO ACCESS /profile
- Method: GET http://localhost:3002/profile
Authorization tab: Bearer Token
   - Token: token-1 (from the response above)

USING CURL:
curl -X POST http://localhost:3002/login -H "Content-Type: application/json" -d '{"username":"john","password":"pass"}'

curl -H "Authorization: Bearer token-1" http://localhost:3002/profile

*/
