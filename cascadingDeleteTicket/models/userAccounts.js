'use strict';
module.exports = (sequelize, DataTypes) => {
  const UserAccount = sequelize.define('UserAccount', {
    name: DataTypes.STRING
  }, {
    underscored: true,
    tableName: 'user_accounts'
  });

  UserAccount.associate = function(models) {
    UserAccount.hasMany(models.Ticket, {
      foreignKey: 'user_account_id',
      onDelete: 'CASCADE'
    });
  };

  return UserAccount;
};
