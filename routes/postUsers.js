// POST /users
// POST http://localhost:3000/users
/*{
  "name": "rahul",
  "city": "mumbai",
  "education": "M.Tech"
}
 */
const express = require('express');
const router = express.Router();
const users = require('../data/users');

// POST /users
router.post('/', (req, res) => {
  const { name, city, education } = req.body;
  if (!name || !city || !education) {
    return res.status(400).send('All fields required');
  }

  const newUser = { name, city, education };
  users.push(newUser);
  res.status(201).json(newUser);
});

module.exports = router;
