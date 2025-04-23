// PATCH /users/:name - PATCH http://localhost:3000/users/rahul
/*{
  "city": "pune"
}
 */
const express = require('express');
const router = express.Router();
const users = require('../data/users');

// PATCH /users/:name
router.patch('/:name', (req, res) => {
  const user = users.find(u => u.name === req.params.name);
  if (!user) return res.status(404).send("User not found");

  const { city, education } = req.body;
  if (city) user.city = city;
  if (education) user.education = education;

  res.json(user);
});

module.exports = router;

