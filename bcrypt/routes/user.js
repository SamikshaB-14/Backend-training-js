const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { UserAccount } = require('../models'); 
const router = express.Router();

const SECRET = 'jwt_secret'; 

// POST /user/signup
router.post('/signup', async (req, res) => {
  try {
    const { name, address, mobileNo, username, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await UserAccount.create({
      name,
      address,
      mobileNo,
      username,
      password: hashedPassword
    });

    res.json({ message: 'User created', data: user });
  } catch (err) {
    res.status(500).json({ message: 'Signup failed', error: err.message });
  }
});

// POST /user/login
router.post('/login', async (req, res) => {
  const { username, password } = req.body;

  try {
    const user = await UserAccount.findOne({ where: { username } });

    if (!user) return res.status(401).json({ message: 'User not found' });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ message: 'Invalid password' });

    const token = jwt.sign(
      { id: user.id, username: user.username },
      SECRET,
      { expiresIn: '1h' }
    );

    res.json({ message: 'Login successful', data: token });
  } catch (err) {
    res.status(500).json({ message: 'Login error', error: err.message });
  }
});

module.exports = router;
