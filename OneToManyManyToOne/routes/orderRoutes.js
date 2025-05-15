const express = require('express');
const router = express.Router();
const { Order, User } = require('../models'); // Importing Sequelize models (Order and User)

// GET /orders/:id 
router.get('/orders/:id', async (req, res) => { // Fetching a single order by ID, along with its associated user
    // Find the order by its primary key (ID)
    // Also include the User who placed the order (eager loading)
  const order = await Order.findByPk(req.params.id, { 
    include: [{ model: User, attributes: ['id', 'name', 'email'] }] // Only include selected user fields
  });
  if (!order) return res.status(404).json({ message: 'Order not found' });
  res.json(order);
});

module.exports = router;
