const express = require('express');
const router = express.Router();
const productController = require('./product.controller');
const productValidator = require('./product.validator');
const { authenticate, isAdmin } = require('../../middlewares/authenticate.middleware');
const validationMiddleware = require('../../middlewares/validation.middleware');

// Public routes
router.get('/', validationMiddleware(productValidator.getAllProducts), productController.getAllProducts);
router.get('/search', validationMiddleware(productValidator.searchProducts), productController.searchProducts);
router.get('/category/:categoryId', validationMiddleware(productValidator.getProductsByCategory), productController.getProductsByCategory);
router.get('/:id/category', validationMiddleware(productValidator.getProductWithCategory), productController.getProductWithCategory);
router.get('/:id', validationMiddleware(productValidator.getProductById), productController.getProductById);

// Protected routes
router.post('/', authenticate, isAdmin, validationMiddleware(productValidator.createProduct), productController.createProduct);
router.put('/:id', authenticate, isAdmin, validationMiddleware(productValidator.updateProduct), productController.updateProduct);
router.delete('/:id', authenticate, isAdmin, validationMiddleware(productValidator.deleteProduct), productController.deleteProduct);

module.exports = router;
