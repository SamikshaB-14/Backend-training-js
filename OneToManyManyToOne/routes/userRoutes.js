const express = require('express');
const router = express.Router();
const { User, Order } = require('../models');

// GET /users/:id/orders
router.get('/users/:id/orders', async (req, res) => { // fetch all orders for a specific user by user ID
  const user = await User.findByPk(req.params.id, {
    include: [Order]
  });
  if (!user) return res.status(404).json({ message: 'User not found' });
  res.json(user.Orders);
});

module.exports = router;
