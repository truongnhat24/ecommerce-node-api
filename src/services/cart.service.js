const cartRepository = require('../repositories/cart.repository');

class CartService {
    async getUserCart(userId) {
        return await cartRepository.getUserCart(userId);
    }

    async addToCart(userId, productId, quantity) {
        console.log('uiser id: ', userId);
        if (!productId || !quantity) {
            throw new Error('Product ID and quantity are required');
        }
        return await cartRepository.addToCart(userId, productId, quantity);
    }

    async updateCartItemQuantity(cartId, quantity) {
        if (quantity < 1) {
            throw new Error('Quantity must be greater than 0');
        }
        return await cartRepository.updateCartItemQuantity(cartId, quantity);
    }

    async removeFromCart(cartId) {
        return await cartRepository.removeFromCart(cartId);
    }

    async clearCart(userId) {
        return await cartRepository.clearCart(userId);
    }
}

module.exports = new CartService();
