'use strict';
const {
  Model
} = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Order extends Model {
    static associate(models) {
      // Each order belongs to one user
      Order.belongsTo(models.User, {
        foreignKey: 'UserId',
        onDelete: 'CASCADE'  // Optional here — useful only if you also delete users through Order
      });
    }
  }

  Order.init({
    description: DataTypes.STRING,
    UserId: DataTypes.INTEGER  // Make sure this field is here
  }, {
    sequelize,
    modelName: 'Order',
  });

  return Order;
};
