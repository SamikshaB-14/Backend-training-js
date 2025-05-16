const express = require('express');
const app = express();
const { sequelize } = require('./models');

const postUserRoute = require('./route/postUser');
const deleteUserRoute = require('./route/deleteUser');
const getUserRoute = require('./route/getUser');

app.use(express.json());

app.use('/users', postUserRoute);
app.use('/users', deleteUserRoute); // This must match router.delete('/:id')
app.use('/users', getUserRoute);

app.listen(3000, async () => {
  await sequelize.authenticate();
  console.log('Server running on http://localhost:3000');
});
