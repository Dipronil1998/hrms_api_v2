const { logger } = require('../../../infrastructure/logging/logger');

class UserRepository {
  constructor({ databasePg }) {
    this.db = databasePg.getDbContext();
  }

  async createUser(userdata) {
    try {
      const user = await this.db.create('users', userdata);
      user.userType = user.user_type;
      return user;
    } catch (error) {
      logger.error('Failed to create User', { error: error.message || error.error, userdata });
      throw error;
    }
  }
}

module.exports = UserRepository;
