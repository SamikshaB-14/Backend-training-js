import express from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

const users = [];

router.post('/signup', async (req, res) => {
  const { name, address, mobileNo, password } = req.body;
  const hashedPassword = await bcrypt.hash(password, 10);
  users.push({ name, address, mobileNo, password: hashedPassword });
  res.json({ message: 'User created' });
});

//POST http://localhost:3000/user/signup
/*
{
  "name": "admin",
  "address": "Street 1",
  "mobileNo": "1234567890",
  "password": "admin"
}
 */

router.post('/login', async (req, res) => {
  const { username, password } = req.body;
  const user = users.find(u => u.name === username);
  if (!user) return res.status(401).json({ message: 'Invalid user' });

  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.status(401).json({ message: 'Invalid password' });

  const token = jwt.sign({ username: user.name }, 'secretkey', { expiresIn: '1h' });
  res.json({ message: 'Login successful', data: token });
});
// POST http://localhost:3000/user/login
// {
//   "username": "admin",
//   "password": "admin"
// }

router.get('/profile', authenticate, (req, res) => {
  res.json({ message: 'Profile accessed', user: req.user });
});
// GET http://localhost:3000/user/profile

export default router;
