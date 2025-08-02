const { User } = require('../models');
const BaseRepository = require('./base.repository');

class UserRepository extends BaseRepository {
	constructor() {
		super(User);
	}

	async findByEmail(email) {
		return await this.model.findOne({ where: { email } });
	}

	async findByUsername(username) {
		return await this.model.findOne({ where: { username } });
	}
}

module.exports = new UserRepository();
