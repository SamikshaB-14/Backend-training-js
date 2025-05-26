'use strict';
module.exports = (sequelize, DataTypes) => {
  const User = sequelize.define('User', {
    name: DataTypes.STRING
  }, {
    tableName: 'users',
    underscored: true
  });
  
  User.associate = function(models) {
    User.hasMany(models.Ticket, {
      foreignKey: 'user_id',
      onDelete: 'CASCADE'
    });
  };

  return User;
};
