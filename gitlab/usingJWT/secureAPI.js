// When a user sends a login request with their name, the server creates a signed token using a secret key.
// This token is sent back to the user. Now, whenever the user wants to access protected data, they send this token.
// The server checks if the token is valid using the same secret. If it's valid and not expired,
// the user is allowed to see the protected data. If the token is missing, invalid, or expired,
// access is denied. This helps keep secure data safe and ensures only logged-in users can access it.
//
// This process is used to protect APIs and keep data private between trusted users and the server.

const express = require('express');
const jwt = require('jsonwebtoken');
const app = express();
app.use(express.json());

const SECRET = 'secret-key';

// Simulate login route
app.post('/login', (req, res) => {
  const { username } = req.body;
  const token = jwt.sign({ username }, SECRET, { expiresIn: '1h' });
  res.json({ token });
});
// POST - http://localhost:3001/login

// Middleware to protect routes
function verifyToken(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.sendStatus(403);

  const token = authHeader.split(' ')[1];
  jwt.verify(token, SECRET, (err, user) => {
    if (err) return res.sendStatus(403);
    req.user = user;
    next();
  });
}

// Protected route
app.get('/secure-data', verifyToken, (req, res) => {
  res.json({ message: `Hello ${req.user.username}, this is secure data.` });
});
// GET - http://localhost:3001/secure-data

app.listen(3001, () => 
    console.log('JWT API running at http://localhost:3001')
);
