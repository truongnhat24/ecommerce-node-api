const { Cart, CartItem, Product } = require('../models');
const BaseRepository = require('./base.repository');

class CartRepository extends BaseRepository {
    constructor() {
        super(Cart);
    }

    async getUserCart(userId) {
        // const cart = await Cart.findOne({
        //     where: {
        //         user_id: userId,
        //         status: '1'
        //     },
        //     include: [{
        //         model: CartItem,
        //         attributes: ['id', 'cart_id', 'quantity'],
        //         include: [{
        //             model: Product,
        //             attributes: [
        //                 ['id', 'product_id'],
        //                 'name',
        //                 'description',
        //                 'image',
        //                 'price',
        //                 'status',
        //             ]
        //         }]
        //     }]
        // });
        // if (!cart) {
        //     return await Cart.create({
        //         user_id: userId,
        //         status: '1'
        //     });
        // }
        // console.log('Cart found:', cart);

        // return cart.CartItems.map(item => ({
        //     id: item.id, 
        //     quantity: item.quantity,
        //     ...item.Product.dataValues
        // }));

        let cart = await Cart.findOne({
            where: { user_id: userId, status: '1' },
            include: [{
                model: CartItem,
                attributes: ['id', 'cart_id', 'quantity'],
                include: [{
                    model: Product,
                    attributes: [
                        ['id', 'product_id'],
                        'name',
                        'description',
                        'image',
                        'price',
                        'status',
                    ],
                }],
            }],
        });

        if (!cart) {
            cart = await Cart.create({ user_id: userId, status: '1' });
            
            cart = await Cart.findByPk(cart.id, {
                include: [{
                    model: CartItem,
                    attributes: ['id', 'cart_id', 'quantity'],
                    include: [{
                        model: Product,
                        attributes: [
                            ['id', 'product_id'],
                            'name',
                            'description',
                            'image',
                            'price',
                            'status',
                        ],
                    }],
                }],
            });
        }

        return cart.toJSON();
    }

    async addToCart(userId, productId, quantity) {
        let cart = await this.getUserCart(userId);
        console.log('Current cart:', cart);
        const existingItem = await CartItem.findOne({
            where: {
                cart_id: cart.id,
                product_id: productId
            }
        });

        if (existingItem) {
            return await existingItem.update({
                quantity: existingItem.quantity + quantity
            });
        }

        return await CartItem.create({
            cart_id: cart.id,
            product_id: productId,
            quantity
        });
    }

    async updateCartItemQuantity(cartItemId, quantity) {
        const cartItem = await CartItem.findByPk(cartItemId);
        if (!cartItem) {
            throw new Error('Cart item not found');
        }

        return await cartItem.update({ quantity });
    }

    async removeFromCart(cartItemId) {
        const cartItem = await CartItem.findByPk(cartItemId);
        if (!cartItem) {
            throw new Error('Cart item not found');
        }

        return await cartItem.destroy();
    }

    async clearCart(userId) {
        const cart = await this.getUserCart(userId);

        await CartItem.destroy({
            where: { cart_id: cart.id }
        });

        return true;
    }
}

module.exports = new CartRepository();
