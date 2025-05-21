'use strict';
module.exports = (sequelize, DataTypes) => {
  const User = sequelize.define('User', {
    name: DataTypes.STRING
  }, {
    tableName: 'users', 
    underscored: true   // converting all fields like createdAt → created_at
  });

  User.associate = function(models) {
    User.hasMany(models.Ticket, {
      foreignKey: 'userId',
      onDelete: 'CASCADE'
    });
  };

  return User;
};
