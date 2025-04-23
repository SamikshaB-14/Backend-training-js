// PUT /users - PUT http://localhost:3000/users
/*{
  "name": "rahul",
  "city": "delhi",
  "education": "PhD"
}
 */
const express = require('express');
const router = express.Router();
const users = require('../data/users');

// PUT /users
router.put('/', (req, res) => {
  const { name, city, education } = req.body;

  const user = users.find(u => u.name === name);
  if (!user) return res.status(404).send("User not found");

  user.city = city;
  user.education = education;
  res.json(user);
});

module.exports = router;

