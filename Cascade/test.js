/*
Cascading deletion is a behavior in databases where deleting a parent record automatically deletes its 
related child records.
onDelete: 'CASCADE' - If the parent is deleted, delete all related rows in the child table.
*/

const { User, Order, sequelize } = require('./models');

(async () => {
  const user = await User.create({
    name: 'Bob',
    email: 'bob@example.com'
  });

  await Order.bulkCreate([
    { description: 'Order 1', UserId: user.id },
    { description: 'Order 2', UserId: user.id }
  ]);

  console.log(await Order.findAll({ where: { UserId: user.id } })); // Orders exist

  await user.destroy(); // Cascade deletion

  const remaining = await Order.findAll({ where: { UserId: user.id } });
  console.log(remaining); // [] — orders deleted
})();
