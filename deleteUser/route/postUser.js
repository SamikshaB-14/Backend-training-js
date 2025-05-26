const express = require('express');
const router = express.Router();
const { User } = require('../models');

// POST /users
// { "name":"Samiksha" }
router.post('/', async (req, res) => {
  try {
    const { name } = req.body;
    const newUser = await User.create({ name });
    res.status(201).json(newUser);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Internal server error' });
  }
});

module.exports = router;


// POST http://localhost:3000/users
// {
//   "name": "Ram Chandra"
// }