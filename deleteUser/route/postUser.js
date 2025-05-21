const express = require('express');
const router = express.Router();
const { User } = require('../models');

// POST /users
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
