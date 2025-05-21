'use strict';
module.exports = (sequelize, DataTypes) => {
  const Ticket = sequelize.define('Ticket', {
    title: DataTypes.STRING,
    userAccountId: {
      type: DataTypes.INTEGER,
      field: 'user_account_id'
    }
  }, {
    underscored: true,
    tableName: 'tickets'
  });

  Ticket.associate = function(models) {
    Ticket.belongsTo(models.UserAccount, {
      foreignKey: 'user_account_id'
    });
  };

  return Ticket;
};
