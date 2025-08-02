const productRepository = require('../repositories/product.repository');

class ProductService {
	async getAllProducts({ offset = 0, limit = 10, sort = 'newest', filters = {} } = {}) {
		const order = this._getSortOrder(sort);

		const cleanFilters = {
			...(filters.category && { categoryId: filters.category }),
			...(filters.minPrice && { minPrice: filters.minPrice }),
			...(filters.maxPrice && { maxPrice: filters.maxPrice }),
			...(filters.status && { status: filters.status }),
			...(filters.searchText && { searchText: filters.searchText })
		};

		const result = await productRepository.getProducts({
			filters: cleanFilters,
			order,
			offset,
			limit
		});

		return {
			products: result.rows,
			total: result.count,
			pagination: {
				page: Math.floor(offset / limit) + 1,
				limit,
				totalPages: Math.ceil(result.count / limit)
			}
		};
	}

	_getSortOrder(sort) {
		const orderMap = {
			'price_asc': [['price', 'ASC']],
			'price_desc': [['price', 'DESC']],
			'newest': [['createdAt', 'DESC']]
		};
		return orderMap[sort] || orderMap.newest;
	}

	async getProductById(id) {
		const product = await productRepository.findById(id);
		if (!product) {
			throw new Error('Sản phẩm không tồn tại');
		}
		return product;
	}

	async getProductWithCategory(id) {
		const product = await productRepository.findWithCategory(id);
		if (!product) {
			throw new Error('Sản phẩm không tồn tại');
		}
		return product;
	}

	async getProductsByCategory(categoryId, options = {}) {
		return await productRepository.findByCategory(categoryId, {
			order: [['name', 'ASC']],
			...options
		});
	}

	async searchProducts(keyword, options = {}) {
		return await productRepository.searchProducts(keyword, {
			order: [['name', 'ASC']],
			...options
		});
	}

	async createProduct(productData) {
		return await productRepository.create(productData);
	}

	async updateProduct(id, productData) {
		const product = await productRepository.findById(id);
		if (!product) {
			throw new Error('Sản phẩm không tồn tại');
		}

		return await productRepository.update(id, productData);
	}

	async deleteProduct(id) {
		const product = await productRepository.findById(id);
		if (!product) {
			throw new Error('Sản phẩm không tồn tại');
		}

		return await productRepository.delete(id);
	}

	async updateStock(id, quantity) {
		const product = await productRepository.findById(id);
		if (!product) {
			throw new Error('Sản phẩm không tồn tại');
		}

		if (product.stock < quantity) {
			throw new Error('Số lượng sản phẩm không đủ');
		}

		return await productRepository.update(id, {
			stock: product.stock - quantity
		});
	}
}

module.exports = new ProductService();
