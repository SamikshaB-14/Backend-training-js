'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('Orders', [
      { description: 'Order 1', UserId: 1, createdAt: new Date(), updatedAt: new Date() },
      { description: 'Order 2', UserId: 1, createdAt: new Date(), updatedAt: new Date() },
      { description: 'Order 3', UserId: 2, createdAt: new Date(), updatedAt: new Date() }
    ]);
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Orders', null, {});
  }
};
