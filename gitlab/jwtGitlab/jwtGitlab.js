// When a user logs in by sending their username, the server creates a JWT token (like a digital access card).
// The user saves this token and includes it in the headers of future requests.
//
// When the user sends a request to create a GitLab issue, the server first checks the token to make sure the user is allowed.
// If the token is valid, the server reads the issue title and description from the request,
// and then sends it to GitLab using Axios along with a Personal Access Token (PAT) that proves the server has permission.
//
// GitLab creates the issue in the selected project, sends back the issue info, and the server responds with a message
// saying which user (from the token) created the issue. This keeps the API secure and tracks who is creating issues.

const express = require('express');
const jwt = require('jsonwebtoken');
const axios = require('axios');
const app = express();
app.use(express.json());

const SECRET = 'secret-key';
const GITLAB_TOKEN = 'glpat-Psq9ksvXBFF3yrFs_Cey';
const PROJECT_ID = '68457864';

// Middleware
function verifyToken(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.sendStatus(403);
  jwt.verify(token, SECRET, (err, user) => {
    if (err) return res.sendStatus(403);
    req.user = user;
    next();
  });
}

// Login to get JWT
app.post('/login', (req, res) => {
  const { username } = req.body;
  const token = jwt.sign({ username }, SECRET, { expiresIn: '1h' });
  res.json({ token });
});
// POST - http://localhost:3002/login

// Secure + GitLab route
app.post('/secure-create-issue', verifyToken, async (req, res) => {
  const { title, description } = req.body;
  try {
    const response = await axios.post(
      `https://gitlab.com/api/v4/projects/${PROJECT_ID}/issues`,
      { title, description },
      {
        headers: {
          'Private-Token': GITLAB_TOKEN,
          'Content-Type': 'application/json',
        },
      }
    );
    res.json({ message: `Issue created by ${req.user.username}`, data: response.data });
  } catch (err) {
    res.status(400).json({ error: err.response?.data || err.message });
  }
});

// POST - http://localhost:3002/secure-create-issue
/*
{ 
    "title": "Secure Bug",
    "description": "Only logged-in users can report bugs"
}
*/

app.listen(3002, () => console.log('Full API running at http://localhost:3002'));
