// DELETE /users/:name - DELETE http://localhost:3000/users/rahul
const express = require('express');
const router = express.Router();
const users = require('../data/users');

// DELETE /users/:name
router.delete('/:name', (req, res) => {
  const index = users.findIndex(u => u.name === req.params.name);
  if (index === -1) return res.status(404).send("User not found");

  users.splice(index, 1);
  res.status(204).send();
});

module.exports = router;
