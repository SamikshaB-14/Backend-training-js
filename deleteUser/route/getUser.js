const express = require('express');
const router = express.Router();
const { User, Ticket } = require('../models');

// GET /users → All users
router.get('/', async (req, res) => {
  try {
    const users = await User.findAll({ include: Ticket });
    res.json(users);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// GET /users/:id → One user by ID
router.get('/:id', async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id, { include: Ticket });

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json(user);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
