// We need express to create our server
const express = require('express');

// Passport helps us manage authentication easily
const passport = require('passport');

// We are using BearerStrategy because we want to use Bearer Tokens for auth
const BearerStrategy = require('passport-http-bearer').Strategy;

// Create the app (like making our small server)
const app = express();

// Fake tokens that we will allow
// It's like saying "these are the magic keys allowed to enter"
const TOKENS = {
  'abc123': { username: 'Ram' },
  'xyz789': { username: 'Sham' }
};

// Tell passport to use Bearer strategy
// It will check if the provided token is in our TOKENS list
passport.use(new BearerStrategy((token, done) => {
  const user = TOKENS[token]; // Look for the user matching this token
  if (!user) return done(null, false); // If no user, authentication fails
  return done(null, user); // If user found, authentication succeeds
}));

// Tell our app to use passport
app.use(passport.initialize());

// A protected route: /secret
// Only people with the correct Bearer token can access this
app.get('/secret',
  passport.authenticate('bearer', { session: false }), // Check the token
  (req, res) => res.send(`Welcome ${req.user.username}`) // If correct, greet them!
);

// Start the server on port 3001
app.listen(3001, () => console.log('Server running at http://localhost:3001/secret'));

/*
USING POSTMAN:
 GET: http://localhost:3001/secret
 Authorization: Bearer Token
   - Token: abc123 (or xyz789)
- Welcome Ram (if you used abc123)
- Welcome Sham (if you used xyz789)

USING CURL:
curl -H "Authorization: Bearer abc123" http://localhost:3001/secret

curl -H "Authorization: Bearer xyz789" http://localhost:3001/secret
*/
