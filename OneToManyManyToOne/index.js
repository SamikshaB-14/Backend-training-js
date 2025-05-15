const express = require('express'); // importing express
const app = express();
const { sequelize } = require('./models'); // importing sequelize present in models folder

const userRoutes = require('./routes/userRoutes');
const orderRoutes = require('./routes/orderRoutes');

app.use(express.json());
app.use('/', userRoutes); // GET - http://localhost:3000/users/1/orders
app.use('/', orderRoutes); // GET - http://localhost:3000/orders/1

const PORT = 3000; // executing code on port 3000
app.listen(PORT, async () => {
  await sequelize.authenticate();
  console.log(`Server running on http://localhost:${PORT}`);
});
