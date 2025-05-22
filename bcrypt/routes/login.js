const jwt = require('jsonwebtoken');
const SECRET = 'your_jwt_secret'; // Replace with env var in production

router.post('/login', async (req, res) => {
  const { username, password } = req.body;

  try {
    const user = await UserAccount.findOne({ where: { username } });
    if (!user) return res.status(401).json({ message: 'User not found' });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ message: 'Invalid password' });

    const token = jwt.sign({ id: user.id, username: user.username }, SECRET, { expiresIn: '1h' });

    res.json({ message: 'Login successful', data: token });
  } catch (err) {
    res.status(500).json({ message: 'Login error', error: err.message });
  }
});
