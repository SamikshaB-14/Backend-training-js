'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  const Order = sequelize.define('Order', {
    description: DataTypes.STRING,
    UserId: DataTypes.INTEGER
  });

  Order.associate = function(models) {
    Order.belongsTo(models.User, { foreignKey: 'UserId' });
  };

  return Order;
};
