const { Product } = require('../models');
const { Op } = require('sequelize');
const BaseRepository = require('./base.repository');

class ProductRepository extends BaseRepository {
	constructor() {
		super(Product);
	}

	async getProducts({ filters = {}, order = [['createdAt', 'DESC']], offset = 0, limit = 10 }) {
		try {
			const where = {};

			if (filters.categoryId && Number.isInteger(parseInt(filters.categoryId))) {
				where.categoryId = filters.categoryId;
			}

			if (filters.minPrice || filters.maxPrice) {
				where.price = {};
				if (filters.minPrice && !isNaN(filters.minPrice)) {
					where.price[Op.gte] = parseFloat(filters.minPrice);
				}
				if (filters.maxPrice && !isNaN(filters.maxPrice)) {
					where.price[Op.lte] = parseFloat(filters.maxPrice);
				}
			}

			if (filters.status !== undefined) {
				where.status = Boolean(filters.status);
			}

			if (filters.searchText && typeof filters.searchText === 'string') {
				const searchText = filters.searchText.trim();
				if (searchText) {
					where[Op.or] = [
						{ name: { [Op.like]: `%${searchText}%` } },
						{ description: { [Op.like]: `%${searchText}%` } }
					];
				}
			}

			return await Product.findAndCountAll({
				where,
				order,
				offset: parseInt(offset),
				limit: parseInt(limit),
				distinct: true
			});
		} catch (error) {
			throw new Error(`Error fetching products: ${error.message}`);
		}
	}

	async findWithCategory(id) {
		try {
			const product = await this.model.findByPk(id, {
				include: ['Category']
			});
			if (!product) {
				throw new Error('Product not found');
			}
			return product;
		} catch (error) {
			throw new Error(`Error finding product: ${error.message}`);
		}
	}

	async findByCategory(categoryId, options = {}) {
		if (!categoryId || !Number.isInteger(parseInt(categoryId))) {
			throw new Error('Valid categoryId is required');
		}

		try {
			return await this.model.findAll({
				where: { category_id: categoryId },
				...options
			});
		} catch (error) {
			throw new Error(`Error finding products by category: ${error.message}`);
		}
	}

	async searchProducts(keyword, options = {}) {
		if (!keyword || typeof keyword !== 'string') {
			throw new Error('Valid search keyword is required');
		}

		try {
			return await this.getProducts({
				filters: { searchText: keyword },
				...options
			});
		} catch (error) {
			throw new Error(`Error searching products: ${error.message}`);
		}
	}
}

module.exports = new ProductRepository();
