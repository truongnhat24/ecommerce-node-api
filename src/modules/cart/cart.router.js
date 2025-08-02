const express = require('express');
const router = express.Router();
const cartController = require('./cart.controller');
const { authenticate } = require('../../middlewares/authenticate.middleware');
const validate = require('../../middlewares/validation.middleware');
const cartValidator = require('./cart.validator');

// All cart routes require authentication
router.use(authenticate);

router.get('/', validate(cartValidator.getUserCart), cartController.getCart);
router.post('/add', validate(cartValidator.addToCart), cartController.addToCart);
router.put('/item/:id', validate(cartValidator.updateCartItem), cartController.updateQuantity);
router.delete('/item/:id', validate(cartValidator.removeCartItem), cartController.removeFromCart);
router.delete('/clear', cartController.clearCart);

module.exports = router;
