const cartService = require('../../services/cart.service');
const errorResponse = require('../../helpers/response.helper');

class CartController {
    async getCart(req, res) {
        try {
            const cart = await cartService.getUserCart(req.user.id);
            res.json({
                success: true,
                data: cart
            });
        } catch (error) {
            errorResponse(res, error);
        }
    }

    async addToCart(req, res) {
        try {
            console.log('Adding to cart:', req.body);
            const cart = await cartService.addToCart(
                req.user.id,
                req.body.productId,
                req.body.quantity
            );
            res.json({
                success: true,
                message: 'Item added to cart',
                data: cart
            });
        } catch (error) {
            errorResponse(res, error);
        }
    }

    async updateQuantity(req, res) {
        try {
            const cartItem = await cartService.updateCartItemQuantity(
                req.params.id,
                req.body.quantity
            );
            res.json({
                success: true,
                message: 'Cart updated',
                data: cartItem
            });
        } catch (error) {
            errorResponse(res, error);
        }
    }

    async removeFromCart(req, res) {
        try {
            await cartService.removeFromCart(req.params.id);
            res.json({
                success: true,
                message: 'Item removed from cart'
            });
        } catch (error) {
            errorResponse(res, error);
        }
    }

    async clearCart(req, res) {
        try {
            await cartService.clearCart(req.user.id);
            res.json({
                success: true,
                message: 'Cart cleared'
            });
        } catch (error) {
            errorResponse(res, error);
        }
    }
}

module.exports = new CartController();
