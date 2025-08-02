'use strict';

module.exports = {
  async up (queryInterface, Sequelize) {
    const categories = await queryInterface.sequelize.query(
      `SELECT id from Categories;`
    );
    
    const categoryRows = categories[0];

    return queryInterface.bulkInsert('Products', [
      // Smartphones
      {
        category_id: categoryRows[0].id,
        name: 'iPhone 14 Pro',
        description: 'Latest Apple flagship smartphone',
        price: 999,
        quantity: 50,
        image: 'iphone14pro.png',
        status: 1,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        category_id: categoryRows[0].id,
        name: 'Samsung Galaxy S23',
        description: 'Samsung flagship smartphone',
        price: 899,
        quantity: 45,
        image: 'samsung-galaxy-s23.jpg',
        status: 1,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      // Laptops
      {
        category_id: categoryRows[1].id,
        name: 'MacBook Pro M2',
        description: 'Apple laptop with M2 chip',
        price: 1299,
        quantity: 30,
        image: 'macbook-m2-pro.png',
        status: 1,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        category_id: categoryRows[1].id,
        name: 'Dell XPS 15',
        description: 'Premium Windows laptop',
        price: 1499,
        quantity: 25,
        image: 'dell-xps.jpg',
        status: 1,
        createdAt: new Date(),
        updatedAt: new Date()
      },
    ]);
  },

  async down (queryInterface, Sequelize) {
    return queryInterface.bulkDelete('Products', null, {});
  }
};
