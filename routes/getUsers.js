// GET /users or GET /users?name=shubham
// GET http://localhost:3000/users
// GET http://localhost:3000/users?name=shubham

const express = require('express');
const router = express.Router();
const users = require('../data/users');

router.get('/', (req, res) => {
  const name = req.query.name;
  if (name) {
    const user = users.find(u => u.name.toLowerCase() === name.toLowerCase());
    if (!user) return res.status(404).send('User not found');
    return res.json(user);
  }
  res.json(users);
});

module.exports = router;

