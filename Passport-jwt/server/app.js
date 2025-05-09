// Fixed app.js with full comments and working routes

const express = require('express');
const app = express();
const jwt = require("jsonwebtoken");
const fs = require("fs").promises;
const local = require("./local.json");
const bodyParser = require("body-parser");
const path = require("path");
const passport = require('passport');
const { v4: uuidv4 } = require("uuid");
const LocalStrategy = require("passport-local").Strategy;
const JwtStrategy = require("passport-jwt").Strategy;
const bcrypt = require("bcryptjs");

// Safe load users from users.json
let users = [];
try {
  users = require("./users.json");
  if (!Array.isArray(users)) throw new Error("Not an array");
} catch (err) {
  console.warn("users.json invalid or not an array. Starting with empty list.");
  users = [];
}

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
app.use(bodyParser.urlencoded({ extended: false })); 
app.use(passport.initialize());

// JWT extraction function
function getJwt(req) {
  return local.Authorization?.substring(7); // Remove "Bearer " prefix
}

// JWT Strategy
passport.use(new JwtStrategy({
  secretOrKey: "TOP_SECRET",
  jwtFromRequest: getJwt,
}, async (token, done) => {
  if (token?.user?.email === "tokenerror") {
    return done(new Error("Simulated token error for 'tokenerror' email"), false);
  }
  if (token?.user?.email === "emptytoken") {
    return done(null, false);
  }
  return done(null, token.user);
}));

// Login Strategy
passport.use("login", new LocalStrategy({ usernameField: "email", passwordField: "password" },
  async (email, password, done) => {
    try {
      if (email === "apperror") {
        throw new Error("Simulated application crash.");
      }

      const user = users.find((user) => user.email === email);
      if (!user) {
        return done(null, false, { message: "User not found" });
      }

      const passwordMatches = await bcrypt.compare(password, user.password);
      if (!passwordMatches) {
        return done(null, false, { message: "Invalid credentials" });
      }

      return done(null, user, { message: "You are logged in!" });
    } catch (error) {
      return done(error);
    }
  })
);

// Signup Strategy
passport.use("signup", new LocalStrategy({ usernameField: "email", passwordField: "password" },
  async (email, password, done) => {
    try {
      if (password.length <= 4 || !email) {
        return done(null, false, { message: "Your credentials do not match our criteria." });
      }

      const existingUser = users.find(u => u.email === email);
      if (existingUser) {
        return done(null, false, { message: "Email already exists" });
      }

      const hashedPass = await bcrypt.hash(password, 10);
      const newUser = { email, password: hashedPass, id: uuidv4() };
      users.push(newUser);

      await fs.writeFile('users.json', JSON.stringify(users, null, 2));
      return done(null, newUser, { message: "Signed up successfully" });
    } catch (error) {
      return done(error);
    }
  })
);

// GET http://localhost:3000/
app.get("/", (req, res) => {
  res.send("Nothing to see here.");
});

// GET http://localhost:3000/secureRoute
app.get("/secureRoute", passport.authenticate("jwt", { session: false }), async (req, res) => {
  res.send(`Welcome to the top secret file ${req.user.email}`);
});

// GET http://localhost:3000/logOut
app.get("/logOut", async (req, res) => {
  res.send("Logged out");
});

// GET http://localhost:3000/login
app.get("/login", async (req, res) => {
  res.render("login");
});

// GET http://localhost:3000/signup
app.get("/signup", async (req, res) => {
  res.render("signup");
});

// GET http://localhost:3000/failed
app.get("/failed", async (req, res) => {
  res.send(`Failed! ${req.query?.message}`);
});

// GET http://localhost:3000/success
app.get("/success", async (req, res) => {
  res.send(`Success! ${req.query?.message}`);
});

// POST http://localhost:3000/login
app.post("/login", async (req, res, next) => {
  passport.authenticate("login", async (error, user, info) => {
    if (error) return next(error);
    if (!user) return res.redirect(`/failed?message=${info.message}`);

    const body = { id: user.id, email: user.email };
    const token = jwt.sign({ user: body }, "TOP_SECRET");

    await fs.writeFile("local.json", JSON.stringify({ Authorization: `Bearer ${token}` }, null, 2));
    res.redirect(`/success?message=${info.message}`);
  })(req, res, next);
});

// POST http://localhost:3000/signup
app.post("/signup", async (req, res, next) => {
  passport.authenticate("signup", async (error, user, info) => {
    if (error) return next(error);
    if (!user) return res.redirect(`/failed?message=${info.message}`);

    const body = { id: user.id, email: user.email };
    const token = jwt.sign({ user: body }, "TOP_SECRET");

    await fs.writeFile("local.json", JSON.stringify({ Authorization: `Bearer ${token}` }, null, 2));
    res.redirect(`/success?message=${info.message}`);
  })(req, res, next);
});

// Start server
app.listen(3000, () => {
  console.log("Listening on port 3000");
});
