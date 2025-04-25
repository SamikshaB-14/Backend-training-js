// We need express to create our server
const express = require('express');

// Passport helps us manage authentication easily
const passport = require('passport');

// We are using BasicStrategy because we want to use username + password for login
const BasicStrategy = require('passport-http').BasicStrategy;

// Create the app (like making our small server)
const app = express();

// Fake user that we allow to log in
// It's like saying "this is the only person who knows the password"
const USER = { username: 'admin', password: '1234' };

// Tell passport to use Basic strategy
// It will check if the username and password match our fake user
passport.use(new BasicStrategy((username, password, done) => {
  if (username === USER.username && password === USER.password) {
    return done(null, USER); // If username and password are correct, login is successful
  }
  return done(null, false); // If not correct, deny access
}));

// Tell our app to use passport
app.use(passport.initialize());

// A protected route: /private
// Only people with the correct username and password can access this
app.get('/private',
  passport.authenticate('basic', { session: false }), // Ask passport to check login info
  (req, res) => res.send(`Hello ${req.user.username}`) // If login is good, say hello!
);

// Start the server on port 3000
app.listen(3000, () => console.log('Server running at http://localhost:3000/private'));

/*
USING POSTMAN:
 GET: http://localhost:3000/private
 Authorization: Basic Auth
   - Username: admin
   - Password: 1234
- Response: Hello admin

USING CURL:
curl -u admin:1234 http://localhost:3000/private
- Response: Hello admin
*/
