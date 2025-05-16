'use strict';
module.exports = (sequelize, DataTypes) => {
  const Ticket = sequelize.define('Ticket', {
    title: DataTypes.STRING,
    userId: DataTypes.INTEGER
  }, {});

  Ticket.associate = function(models) {
    Ticket.belongsTo(models.User, {
      foreignKey: 'userId'
    });
  };

  return Ticket;
};
