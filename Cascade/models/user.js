'use strict';
const {
  Model
} = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class User extends Model {
    static associate(models) {
      // Defining one-to-many association with Order
      User.hasMany(models.Order, {
        foreignKey: 'UserId',
        onDelete: 'CASCADE'  // Cascade delete when user is deleted
      });
    }
  }

  User.init({
    name: DataTypes.STRING,
    email: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'User',
  });

  return User;
};
