const Validator = require('fastest-validator');

/**
 * Cart Validator using fastest-validator
 * Defines validation schemas for cart-related operations
 */
module.exports = {
    addToCart: {
        $$strict: false,
        body: {
            type: "object",
            props: {
                productId: { type: "number", positive: true },
                quantity: { type: "number", positive: true, min: 1 }
            }
        }
    },

    updateCartItem: {
        $$strict: false,
        params: {
            type: "object",
            props: {
                id: { type: "string", empty: false }
            }
        },
        body: {
            type: "object",
            props: {
                quantity: { type: "number", positive: true, min: 1 }
            }
        }
    },

    removeCartItem: {
        $$strict: false,
        params: {
            type: "object",
            props: {
                id: { type: "string", empty: false }
            }
        }
    },
    
    getUserCart: {
        $$strict: false,
        query: {
            type: "object",
            optional: true,
            props: {}
        }
    }
};
