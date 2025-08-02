module.exports = {
    getAllProducts: {
        $$strict: false,
        query: {
            type: "object",
            optional: true,
            props: {
                page: { type: "string", optional: true },
                limit: { type: "string", optional: true },
                sort: { type: "string", optional: true, enum: ["price_asc", "price_desc", "newest"] },
                category: { type: "string", optional: true },
                minPrice: { type: "string", optional: true },
                maxPrice: { type: "string", optional: true },
                status: { type: "string", optional: true, enum: ["active", "inactive", "draft"] },
                searchText: { type: "string", optional: true }
            }
        }
    },

    searchProducts: {
        $$strict: false,
        query: {
            type: "object",
            optional: true,
            props: {
                keyword: { type: "string", empty: false },
                category: { type: "string", optional: true },
                minPrice: { type: "number", optional: true, min: 0 },
                maxPrice: { type: "number", optional: true, min: 0 },
                page: { type: "number", optional: true, min: 1 },
                limit: { type: "number", optional: true, min: 1, max: 50 }
            }
        }
    },

    getProductById: {
        $$strict: false,
        params: {
            type: "object",
            strict: true,
            props: {
                id: { type: "string", empty: false }
            }
        }
    },

    getProductWithCategory: {
        $$strict: false,
        params: {
            type: "object",
            strict: true,
            props: {
                id: { type: "string", empty: false }
            }
        }
    },

    getProductsByCategory: {
        $$strict: false,
        params: {
            type: "object",
            strict: true,
            props: {
                categoryId: { type: "string", empty: false }
            }
        },
        query: {
            type: "object",
            optional: true,
            props: {
                page: { type: "number", optional: true, min: 1 },
                limit: { type: "number", optional: true, min: 1, max: 100 }
            }
        }
    },

    createProduct: {
        $$strict: false,
        body: {
            type: "object",
            props: {
                name: { type: "string", empty: false, min: 3, max: 100 },
                description: { type: "string", optional: true, max: 500 },
                price: { type: "number", empty: false, min: 0 },
                stock: { type: "number", empty: false, min: 0 },
                categoryId: { type: "string", empty: false },
                images: { type: "array", optional: true, items: "string" },
                status: { type: "string", optional: true, enum: ["active", "inactive", "draft"] }
            }
        }
    },

    updateProduct: {
        $$strict: false,
        params: {
            type: "object",
            strict: true,
            props: {
                id: { type: "string", empty: false }
            }
        },
        body: {
            type: "object",
            props: {
                name: { type: "string", optional: true, min: 3, max: 100 },
                description: { type: "string", optional: true, max: 500 },
                price: { type: "number", optional: true, min: 0 },
                stock: { type: "number", optional: true, min: 0 },
                categoryId: { type: "string", optional: true },
                images: { type: "array", optional: true, items: "string" },
                status: { type: "string", optional: true, enum: ["active", "inactive", "draft"] }
            }
        }
    },

    deleteProduct: {
        $$strict: false,
        params: {
            type: "object",
            strict: true,
            props: {
                id: { type: "string", empty: false }
            }
        }
    }
};