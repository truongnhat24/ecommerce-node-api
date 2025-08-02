'use strict';

module.exports = {
  async up (queryInterface, Sequelize) {
    return queryInterface.bulkInsert('Categories', [
      { name: 'Smartphones', createdAt: new Date(), updatedAt: new Date() },
      { name: 'Laptops',  createdAt: new Date(), updatedAt: new Date() },
      { name: 'Tablets', createdAt: new Date(), updatedAt: new Date() },
      { name: 'Wearables', createdAt: new Date(), updatedAt: new Date() }
    ]);
  },

  async down (queryInterface, Sequelize) {
    return queryInterface.bulkDelete('Categories', null, {});
  }
};
