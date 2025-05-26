'use strict';
module.exports = (sequelize, DataTypes) => {
  const Ticket = sequelize.define('Ticket', {
    title: DataTypes.STRING,
    user_id: DataTypes.INTEGER
  }, {
    tableName: 'tickets',
    underscored: true
  });

  Ticket.associate = function(models) {
    Ticket.belongsTo(models.User, {
      foreignKey: 'user_id'
    });
  };

  return Ticket;
};
