const express = require('express');
const app = express();
const userRoutes = require('./routes/user'); // Make sure path is correct

app.use(express.json());
app.use('/user', userRoutes); // http://localhost:3000/user/login

app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});
